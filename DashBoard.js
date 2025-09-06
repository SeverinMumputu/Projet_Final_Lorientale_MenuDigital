/*************** CONFIG BACKEND ***************/
const API_BASE = "http://192.168.54.202:3000"; // ← adapte à l'hôte de ton server.js

/*************** Modèle / store existants ***************/
const STATUS = {
  RECEIVED: 'RECEIVED',
  PREPARING: 'PREPARING',
  COMPLETED: 'COMPLETED',
  OUT_OF_STOCK: 'OUT_OF_STOCK'
};
const statusLabel = {
  [STATUS.RECEIVED]: 'Commande reçue',
  [STATUS.PREPARING]: 'En préparation',
  [STATUS.COMPLETED]: 'Terminée',
  [STATUS.OUT_OF_STOCK]: 'Rupture de stock'
};
const store = {
  byId: new Map(),     // key: commande_id, value: order
  orderIds: [],        // tri par createdAt desc (on insère en tête si nouveau)
  counters: { total: 0, pending: 0, preparing: 0, completed: 0, oos: 0 }
};

/*************** Utils existants ***************/
const fmt = new Intl.NumberFormat('fr-FR');
const money = v => `${fmt.format(v)} FCFA`;
const pad = n => n.toString().padStart(2, '0');
function formatTime(ts){ const d = new Date(ts); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; }
function formatDate(ts){ const d = new Date(ts); return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()}`; }

function showToast(msg='Réponse envoyée au client ✔'){
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  setTimeout(()=> el.classList.remove('show'), 1800);
}

/*************** Rendu d'une carte (inchangé sauf actions) ***************/
function renderOrderCard(order){
  const wrapper = document.createElement('div');
  wrapper.className = 'order-card';
  wrapper.dataset.id = order.id;

  const itemsPreview = order.items.map(it => `${it.qty}× ${it.dish}`).join(', ');
  const total = order.items.reduce((s,it)=> s + (it.total ?? it.qty * it.unit), 0);

  wrapper.innerHTML = `
    <div class="order-head">
      <div class="table">Table ${order.table}</div>
      <div class="time" title="${formatDate(order.createdAt)}">${formatTime(order.createdAt)}</div>
    </div>
    <div class="order-items">${itemsPreview}</div>
    <div class="order-items meta">Total estimé: <strong>${money(total)}</strong></div>
    <div class="order-actions"></div>
    <div class="order-footer">
      <span>${statusLabel[order.status]}</span>
      <button class="btn ghost" data-action="details">Détails</button>
    </div>
  `;

  const actions = wrapper.querySelector('.order-actions');
  if(order.status === STATUS.RECEIVED){
    actions.appendChild(actionBtn('Confirmer (préparer)', 'ok', () => updateStatus(order.id, STATUS.PREPARING, 'Votre commande est en préparation.')));
    actions.appendChild(actionBtn('Prête', 'primary', () => updateStatus(order.id, STATUS.COMPLETED, 'Votre commande est prête.')));
    actions.appendChild(actionBtn('Rupture', 'danger', () => updateStatus(order.id, STATUS.OUT_OF_STOCK, 'Désolé, article indisponible (rupture).')));
  } else if(order.status === STATUS.PREPARING){
    actions.appendChild(actionBtn('Marquer prête/terminée', 'primary', () => updateStatus(order.id, STATUS.COMPLETED, 'Votre commande est prête.')));
  } else if(order.status === STATUS.OUT_OF_STOCK){
    actions.appendChild(actionBtn('Réactiver (reçue)', 'warn', () => updateStatus(order.id, STATUS.RECEIVED, 'Commande réactivée et reprogrammée.')));
  }

  wrapper.querySelector('[data-action="details"]').addEventListener('click', ()=> openDrawer(order.id));
  return wrapper;
}
function actionBtn(text, variant, onClick){
  const b = document.createElement('button');
  b.className = `btn ${variant}`; b.textContent = text; b.addEventListener('click', onClick); return b;
}

/*************** Ajout & mise à jour dans le store ***************/
function addOrder(order){
  // order.id doit venir du serveur (commande_id)
  if (!order.id) return;
  if (store.byId.has(order.id)) return; // déjà présent
  store.byId.set(order.id, order);
  // insérer en tête selon createdAt (ordre récent d'abord)
  store.orderIds.unshift(order.id);
  store.counters.total += 1;
}
function setOrder(order){
  // remplace / crée si absent
  if (!store.byId.has(order.id)) {
    addOrder(order);
  } else {
    store.byId.set(order.id, order);
  }
}
function mergeOrdersInStore(incomingList){
  // incomingList: [{id, table, createdAt, status, messageToClient, items:[]}]
  for (const o of incomingList) {
    if (!store.byId.has(o.id)) {
      addOrder(o);
    } else {
      // mise à jour (statut, items, message…)
      const prev = store.byId.get(o.id);
      const merged = { ...prev, ...o };
      store.byId.set(o.id, merged);
    }
  }
  recomputeCounters();
  renderAll();
}

/*************** Recompute (inchangé) ***************/
function recomputeCounters(){
  const counts = { total: store.orderIds.length, pending: 0, preparing: 0, completed: 0, oos: 0 };
  store.orderIds.forEach(id => {
    const st = store.byId.get(id).status;
    if(st === STATUS.RECEIVED) counts.pending++;
    else if(st === STATUS.PREPARING) counts.preparing++;
    else if(st === STATUS.COMPLETED) counts.completed++;
    else if(st === STATUS.OUT_OF_STOCK) counts.oos++;
  });
  store.counters = counts;
  document.getElementById('metric-total').textContent = counts.total;
  document.getElementById('metric-pending').textContent = counts.pending;
  document.getElementById('metric-preparing').textContent = counts.preparing;
  document.getElementById('metric-completed').textContent = counts.completed;
  document.getElementById('metric-oos').textContent = counts.oos;
}

/*************** Rendu des sections (inchangé) ***************/
const lists = {
  [STATUS.RECEIVED]: document.getElementById('list-received'),
  [STATUS.PREPARING]: document.getElementById('list-preparing'),
  [STATUS.COMPLETED]: document.getElementById('list-completed'),
  [STATUS.OUT_OF_STOCK]: document.getElementById('list-oos'),
};
function renderAll(){
  Object.values(lists).forEach(el => el.innerHTML = '');

  let vis = { received: 0, preparing: 0, completed: 0, oos: 0 };

  const query = {
    received: { term: document.getElementById('search-received').value.trim().toLowerCase(), date: document.getElementById('date-filter-received').value },
    preparing: { term: document.getElementById('search-preparing').value.trim().toLowerCase(), date: document.getElementById('date-filter-preparing').value },
    completed: { term: document.getElementById('search-completed').value.trim().toLowerCase(), date: document.getElementById('date-filter-completed').value },
    oos: { term: document.getElementById('search-oos').value.trim().toLowerCase(), date: document.getElementById('date-filter-oos').value },
  };
  const inDate = (ts, filter) => {
    if(filter === 'all') return true;
    const d = new Date();
    if(filter === 'today'){
      const start = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
      return ts >= start;
    }
    if(filter === 'last60') return (Date.now() - ts) <= 60*60*1000;
    return true;
  };

  store.orderIds.forEach(id => {
    const order = store.byId.get(id);
    const hay = `${order.table} ${order.items.map(i => i.dish).join(' ')}`.toLowerCase();

    if(order.status === STATUS.RECEIVED){
      const q = query.received; if(!hay.includes(q.term)) return; if(!inDate(order.createdAt, q.date)) return; vis.received++;
      lists[STATUS.RECEIVED].appendChild(renderOrderCard(order));
    }
    if(order.status === STATUS.PREPARING){
      const q = query.preparing; if(!hay.includes(q.term)) return; if(!inDate(order.createdAt, q.date)) return; vis.preparing++;
      lists[STATUS.PREPARING].appendChild(renderOrderCard(order));
    }
    if(order.status === STATUS.COMPLETED){
      const q = query.completed; if(!hay.includes(q.term)) return; if(!inDate(order.createdAt, q.date)) return; vis.completed++;
      lists[STATUS.COMPLETED].appendChild(renderOrderCard(order));
    }
    if(order.status === STATUS.OUT_OF_STOCK){
      const q = query.oos; if(!hay.includes(q.term)) return; if(!inDate(order.createdAt, q.date)) return; vis.oos++;
      lists[STATUS.OUT_OF_STOCK].appendChild(renderOrderCard(order));
    }
  });

  document.getElementById('count-received').textContent = vis.received;
  document.getElementById('count-preparing').textContent = vis.preparing;
  document.getElementById('count-completed').textContent = vis.completed;
  document.getElementById('count-oos').textContent = vis.oos;
}

/*************** Drawer (inchangé) ***************/
const drawer = document.getElementById('drawer');
document.getElementById('close-drawer').addEventListener('click', ()=> drawer.classList.remove('open'));
function openDrawer(orderId){
  const o = store.byId.get(orderId); if(!o) return;
  document.getElementById('drawer-title').textContent = `Table ${o.table} — ${statusLabel[o.status]}`;
  document.getElementById('drawer-sub').textContent = `Créée le ${formatDate(o.createdAt)} à ${formatTime(o.createdAt)} | #${o.id.slice(0,8)}`;
  const itemsEl = document.getElementById('drawer-items'); itemsEl.innerHTML = '';
  let total = 0;
  o.items.forEach(it => {
    const row = document.createElement('div'); row.className = 'row';
    const lineTotal = (it.total ?? it.qty * it.unit);
    total += lineTotal;
    const accomp = it.accomp && it.accomp.length ? `<div class="muted">Accompagnements: ${it.accomp.join(', ')}</div>` : '';
    const comment = it.comment ? `<div class="muted">Commentaire: ${it.comment}</div>` : '';
    row.innerHTML = `
      <div>
        <div><strong>${it.dish}</strong> — ${it.qty} × ${money(it.unit)}</div>
        ${accomp}
        ${comment}
      </div>
      <div>${money(lineTotal)}</div>
      <div></div>
    `;
    itemsEl.appendChild(row);
  });
  document.getElementById('drawer-total').textContent = money(total);
  document.getElementById('drawer-note').textContent = o.messageToClient || '';
  drawer.classList.add('open');
}

/*************** Fetch commandes réelles ***************/
async function fetchAllOrders() {
  try {
    const res = await fetch(`${API_BASE}/commandes`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const list = await res.json(); // [{id, table, createdAt, status, messageToClient, items:[]}]
    // Tri côté client du plus récent au plus ancien
    list.sort((a,b)=> b.createdAt - a.createdAt);
    // Si première fois, remplir l’orderIds en respectant l’ordre
    if (store.orderIds.length === 0) {
      list.forEach(o => {
        store.byId.set(o.id, o);
        store.orderIds.push(o.id);
      });
      recomputeCounters();
      renderAll();
    } else {
      mergeOrdersInStore(list);
    }
  } catch (err) {
    console.error("❌ fetchAllOrders:", err);
  }
}

/*************** Actions statut -> serveur ***************/
async function updateStatus(id, nextStatus, messageToClient){
  // Optimiste: MAJ locale immédiate
  const order = store.byId.get(id);
  if (!order) return;
  const prev = order.status;
  order.status = nextStatus;
  order.messageToClient = messageToClient || '';
  store.byId.set(id, order);
  recomputeCounters();
  renderAll();

  try {
    const res = await fetch(`${API_BASE}/commandes/${encodeURIComponent(id)}/status`, {
      method: "PATCH",
      headers: { "Content-Type":"application/json" },
      body: JSON.stringify({ status: nextStatus, message: messageToClient })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    showToast('Réponse envoyée au client ✔');
  } catch (err) {
    // rollback si erreur
    console.error("❌ PATCH status failed:", err);
    order.status = prev;
    store.byId.set(id, order);
    recomputeCounters();
    renderAll();
    showToast('Échec envoi, réessaie');
  }
}

/*************** Filtres events (inchangé) ***************/
['received','preparing','completed','oos'].forEach(key => {
  const sId = `search-${key}`; const dId = `date-filter-${key}`;
  const s = document.getElementById(sId); const d = document.getElementById(dId);
  if(s) s.addEventListener('input', renderAll);
  if(d) d.addEventListener('change', renderAll);
});
document.getElementById('refresh-received').addEventListener('click', () => fetchAllOrders());

/*************** Init + polling ***************/
(async function init(){
  await fetchAllOrders();
  // polling léger (toutes les 5s) — tu pourras passer en SSE / WebSocket plus tard
  setInterval(fetchAllOrders, 5000);
})();
