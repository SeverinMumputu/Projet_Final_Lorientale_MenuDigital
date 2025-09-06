//********************************************* 
// COPIE INTERFACE MENU INCOMPLET*/
//********************************************* */

<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>L’Orientale — Menu</title>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;600&display=swap" rel="stylesheet" />
  <style>
    :root{
      --navy:#0b3b66;         /* bleu marine principal */
      --navy-700:#093059;
      --ink:#0f172a;          /* texte sombre */
      --muted:#6b7280;        /* gris */
      --bg:#ffffff;           /* fond page */
      --card:#f8fafc;         /* fond cartes plats */
      --accent:#e5b45f;       /* doré subtil */
      --danger:#dc2626;       /* rouge suppression */
      --success:#16a34a;
      --shadow:0 10px 30px rgba(11,59,102,.12);
      --radius:18px;
    }

    *{box-sizing:border-box}
    html,body{height:100%}
    body{margin:0; background:var(--bg); color:var(--navy); font-family:Inter,system-ui,Segoe UI,Roboto,"Helvetica Neue",Arial,sans-serif;}

    /* ===== Header ===== */
    header{
      position:sticky; top:0; z-index:40;
      display:flex; align-items:center; justify-content:space-between;
      padding:14px 18px; background:#ffffffcc; backdrop-filter: blur(8px);
      border-bottom:1px solid #e5e7eb;
    }
    .brand{ display:flex; align-items:center; gap:10px }
    .brand-name{ font-family:"Playfair Display",serif; font-weight:700; font-size:clamp(20px,3.2vw,28px); letter-spacing:.3px; animation:pulse 2.6s ease-in-out infinite }
    .badge-pill{ font-size:12px; color:#0b3b66; opacity:.75 }

    @keyframes pulse{ 0%{transform:scale(1)} 50%{transform:scale(1.04)} 100%{transform:scale(1)} }

    .cart-btn{ position:relative; display:inline-flex; align-items:center; justify-content:center; width:42px; height:42px; border-radius:12px; border:1px solid #e5e7eb; background:#fff; cursor:pointer; box-shadow:var(--shadow); }
    .cart-btn:hover{ transform:translateY(-1px) }
    .cart-icon{ width:22px; height:22px; fill:var(--navy) }
    .cart-count{ position:absolute; top:-6px; right:-6px; min-width:20px; height:20px; padding:0 6px; border-radius:999px; background:#ef4444; color:#fff; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; box-shadow:0 4px 10px rgba(0,0,0,.25) }

    /* ===== Main ===== */
    main{ padding:18px; max-width:1200px; margin:0 auto }

    .filters{ display:flex; gap:10px; overflow-x:auto; padding:6px 4px 12px; scrollbar-width:none }
    .filters::-webkit-scrollbar{ display:none }
    .filter-btn{ flex:0 0 auto; background:#eef2ff; color:var(--navy); border:1px solid #dbeafe; border-radius:999px; padding:8px 14px; font-weight:600; cursor:pointer; transition:.2s ease }
    .filter-btn:hover{ background:#e0e7ff }
    .filter-btn.active{ background:var(--navy); color:#fff; border-color:var(--navy) }

    .grid{ display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:16px; }
    .card{ background:var(--card); border:1px solid #e5e7eb; border-radius:16px; overflow:hidden; box-shadow:var(--shadow); transition:transform .2s ease }
    .card:hover{ transform:translateY(-4px) }
    .card img{ width:100%; height:160px; object-fit:cover }
    .card-body{ padding:14px }
    .title{ font-family:"Playfair Display",serif; font-size:18px; font-weight:700; margin:4px 0 6px }
    .desc{ color:#334155; font-size:14px; line-height:1.45; margin:0 0 8px }
    .accomp-hint{ color:#64748b; font-size:12px; margin:0 0 10px }
    .price{ font-weight:800; letter-spacing:.2px; margin:2px 0 10px }
    .add{ display:inline-flex; align-items:center; gap:8px; background:var(--navy); color:#fff; border:none; border-radius:12px; padding:10px 14px; cursor:pointer; font-weight:700 }
    .add:hover{ background:var(--navy-700) }

    /* ===== Cart Drawer + Overlay ===== */
    .overlay{ position:fixed; inset:0; background:rgba(2,6,23,.35); opacity:0; pointer-events:none; transition:.25s ease; z-index:49 }
    .overlay.show{ opacity:1; pointer-events:auto }

    .cart-drawer{ position:fixed; right:-420px; top:0; width:min(92vw, 400px); height:100dvh; background:#fff; box-shadow:-16px 0 40px rgba(0,0,0,.18); z-index:50; display:flex; flex-direction:column; transition:right .28s ease }
    .cart-drawer.open{ right:0 }

    .cart-head{ display:flex; align-items:center; justify-content:space-between; padding:14px 16px; border-bottom:1px solid #e5e7eb; background:#fff }
    .cart-title{ font-weight:800; color:var(--navy) }
    .close-x{ background:transparent; border:none; font-size:26px; line-height:1; cursor:pointer; color:#1f2937 }

    .cart-list{ flex:1; overflow:auto; padding:10px 12px }
    .cart-row{ display:grid; grid-template-columns: 1fr auto; gap:10px; padding:10px 0; border-bottom:1px solid #f1f5f9 }
    .cart-row:last-child{ border-bottom:none }
    .row-main{ display:flex; flex-direction:column }
    .row-title{ font-weight:700; color:#0b3b66 }
    .row-meta{ font-size:12px; color:#64748b; margin-top:2px }
    .qty{ display:flex; align-items:center; gap:8px; margin-top:8px }
    .qty button{ width:28px; height:28px; border-radius:8px; border:1px solid #e5e7eb; background:#fff; cursor:pointer; font-weight:800 }
    .qty .count{ min-width:24px; text-align:center; font-weight:700 }
    .row-actions{ display:flex; align-items:center; gap:8px }
    .price-tag{ font-weight:800; color:#0f172a; white-space:nowrap }
    .remove{ background:#fff; border:1px solid #fee2e2; color:var(--danger); border-radius:10px; padding:6px 8px; cursor:pointer }

    .cart-summary{ padding:10px 16px; border-top:1px solid #e5e7eb; display:flex; align-items:center; justify-content:space-between; font-weight:800 }

    .cart-footer{ padding:12px 16px; border-top:1px solid #e5e7eb; display:grid; gap:10px }
    .cart-footer label{ font-size:12px; color:#475569 }
    .cart-footer textarea{ width:100%; min-height:60px; resize:vertical; border:1px solid #e5e7eb; border-radius:10px; padding:10px; font-family:Inter,system-ui }

    .accomp-title{ font-weight:700; color:#0b3b66; margin-top:2px }
    .accomp-grid{ display:flex; gap:10px; overflow-x:auto; padding:6px 2px }
    .accomp-card{ border:2px solid #e2e8f0; border-radius:12px; overflow:hidden; cursor:pointer; transition:.18s ease; flex:0 0 auto }
    .accomp-card img{ width:86px; height:86px; display:block; object-fit:cover }
    .accomp-card.active{ border-color:var(--navy) }

    .actions{ display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:2px }
    .btn{ appearance:none; border:none; border-radius:12px; padding:12px 14px; font-weight:800; cursor:pointer }
    .btn-primary{ background:var(--navy); color:#fff }
    .btn-primary:hover{ background:var(--navy-700) }
    .btn-ghost{ background:#fff; color:#0f172a; border:1px solid #e5e7eb }

    
    /* Popup résumé */
    .popup-overlay {
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      background: rgba(0,0,0,0.5);
      display: none;
      align-items: center;
      justify-content: center;
    }

    .popup-content {
      background: #fff;
      padding: 20px;
      border-radius: 15px;
      width: 400px;
      max-height: 80vh;
      overflow-y: auto;
      text-align: center;
      box-shadow: 0 8px 25px rgba(0,0,0,0.3);
      animation: fadeIn 0.3s ease-in-out;
    }

    .popup-content h2 {
      color: #0b3b66;
      margin-bottom: 15px;
    }

    .popup-content button {
      margin: 10px;
      padding: 10px 20px;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      font-weight: bold;
    }

    .btn-confirm {
      background: #0b3b66;
      color: #fff;
    }
     .btn-confirm-popupInfoCommande {
      background: #0b3b66;
      color: #fff;
    }
    .btn-cancel {
      background: #ccc;
    }

    /* Progress circle */
    .progress-container {
      display: none;
      text-align: center;
      margin-top: 50px;
    }

    .circle {
      position: relative;
      width: 150px;
      height: 150px;
      border-radius: 50%;
      border: 10px solid #e0e0e0;
      margin: auto;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .circle-inner {
      position: absolute;
      width: 120px;
      height: 120px;
      border-radius: 50%;
      border: 10px solid #0b3b66;
      animation: rotate 6s linear infinite;
    }

    .circle-text {
      position: absolute;
      font-size: 14px;
      color: #0b3b66;
      font-weight: bold;
      text-align: center;
      width: 100px;
    }

    @keyframes rotate {
      0% { transform: rotate(0deg);}
      100% { transform: rotate(360deg);}
    }

    @keyframes fadeIn {
      from {opacity: 0;}
      to {opacity: 1;}
    }

  </style>
</head>
<body>
  <!-- ===== Header ===== -->
  <header>
    <div class="brand">
      <div class="brand-name">L’orientale</div>
      <div class="badge-pill">Menu digital</div>
    </div>
    <button id="openCart" class="cart-btn" aria-label="Ouvrir le panier">
      <svg class="cart-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h-2l-1 2h2l3.6 7.59-1.35 2.45A2 2 0 0 0 10 18h8v-2h-7.42a.25.25 0 0 1-.22-.37L11.1 14h5.45a2 2 0 0 0 1.8-1.1l3.1-6.2A1 1 0 0 0 20.6 5H7.42L7 4zM7 20a2 2 0 1 0 .001-3.999A2 2 0 0 0 7 20zm10 0a2 2 0 1 0 .001-3.999A2 2 0 0 0 17 20z"/></svg>
      <span id="cartCount" class="cart-count">0</span>
    </button>
  </header>

  <!-- ===== Main ===== -->
  <main>
    <!-- Filtres type Netflix -->
    <nav id="filters" class="filters" aria-label="Catégories de plats"></nav>
    <!-- Grille des plats -->
    <section id="grid" class="grid" aria-live="polite"></section>
  </main>

  <!-- ===== Overlay + Cart Drawer ===== -->
  <div id="overlay" class="overlay" aria-hidden="true"></div>
  <aside id="cartDrawer" class="cart-drawer" aria-label="Panier">
    <div class="cart-head">
      <div class="cart-title">Votre panier</div>
      <button id="closeCart" class="close-x" aria-label="Fermer">&times;</button>
    </div>
    <div id="cartList" class="cart-list"></div>
    <div id="cartSummary" class="cart-summary">
      <span>Total</span>
      <span id="totalPrice">0 F CFA</span>
    </div>
    <div class="cart-footer">
      <label for="orderNote">Commentaire (facultatif)</label>
      <textarea id="orderNote" placeholder="Ex: sans oignons, peu épicé..."></textarea>

      <div id="accompBlock" style="display:none">
        <div id="accompTitle" class="accomp-title">Choisissez un accompagnement (1)</div>
        <div id="accompGrid" class="accomp-grid"></div>
      </div>

      <div class="actions">
        <button class="btn btn-ghost" id="cancelOrder">Annuler commande</button>
        <button class="btn btn-primary" id="validateOrder">Valider commande</button>
        <button class="btn btn-ghost" id="addMore">Ajouter un plat</button>
      </div>
    </div>
  </aside>

  <!-- Popup résumé -->
  <div id="popup-resume"  class="popup-overlay">
    <div class="popup-content">
      <h2>Résumé de votre commande</h2>
      <div id="resume-details"></div>
      <p><b>Table :</b> <span id="table-number">A12</span></p>
      <button class="btn-confirm" onclick="confirmCommande()">Confirmer la commande</button>
      <button class="btn-cancel" onclick="cancelCommande()">Annuler</button>
    </div>
  </div>

   <!-- Popup explicatif du processus de la commande -->
  <div id="popup-infoCommande"  class="popup-overlay">
    <div class="popup-content">
      <h2>Etat de votre commande</h2>
      <p>Restez informé de la préparation de votre commande</p>
      <button class="btn-confirm-popupInfoCommande" onclick="Barre()">Je suis ma commande</button>
    </div>
  </div>


  <!-- Progression circulaire -->
  <div id="progress"  class="progress-container">
    <div class="circle">
      <div class="circle-inner"></div>
      <div class="circle-text" id="progress-text">Attente de confirmation</div>
    </div>
     <p id="message"></p>
  </div>


  <script>
    /*********************** Données dynamiques ************************/
    const DISHES = [
      {
        id: 1,
        category: "Entrées",
        name: "Houmous maison",
        price: 3500,
        img: "https://images.unsplash.com/photo-1604908176997-4319b38b6e66?q=80&w=1200&auto=format&fit=crop",
        desc: "Purée de pois chiches, tahini, citron & huile d'olive.",
        accompText: "Servi avec pain pita tiède.",
        accomp: []
      },
      {
        id: 2,
        category: "Entrées",
        name: "Salade fattoush",
        price: 4200,
        img: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1200&auto=format&fit=crop",
        desc: "Tomates, concombres, radis, herbes & sumac.",
        accompText: "Peut être accompagnée d'une sauce grenade.",
        accomp: []
      },
      {
        id: 3,
        category: "Plats",
        name: "Couscous royal",
        price: 9800,
        img: "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?q=80&w=1200&auto=format&fit=crop",
        desc: "Semoule, légumes, agneau & merguez (part généreuse).",
        accompText: "Accompagnements au choix : semoule fine, semoule moyenne ou riz safrané.",
        accomp: [
          { id:"sem-fine", name:"Semoule fine", img:"https://images.unsplash.com/photo-1514517220038-65f59dba2e31?q=80&w=300&auto=format&fit=crop" },
          { id:"sem-mid", name:"Semoule moyenne", img:"https://images.unsplash.com/photo-1543339494-b4cd30eebdd0?q=80&w=300&auto=format&fit=crop" },
          { id:"riz-saf", name:"Riz safrané", img:"https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=300&auto=format&fit=crop" }
        ]
      },
      {
        id: 4,
        category: "Plats",
        name: "Tajine de poulet citron",
        price: 8900,
        img: "https://images.unsplash.com/photo-1514517220038-65f59dba2e31?q=80&w=1200&auto=format&fit=crop",
        desc: "Poulet, olives vertes & citron confit.",
        accompText: "Choix d'accompagnement: riz ou semoule.",
        accomp: [
          { id:"riz", name:"Riz nature", img:"https://images.unsplash.com/photo-1604908554029-6a8d1f5b2b7f?q=80&w=300&auto=format&fit=crop" },
          { id:"semoule", name:"Semoule", img:"https://images.unsplash.com/photo-1543339494-b4cd30eebdd0?q=80&w=300&auto=format&fit=crop" }
        ]
      },
      {
        id: 5,
        category: "Desserts",
        name: "Baklava pistache",
        price: 3200,
        img: "https://images.unsplash.com/photo-1514517220038-65f59dba2e31?q=80&w=1200&auto=format&fit=crop",
        desc: "Pâtisserie feuilletée au miel & pistache.",
        accompText: "Parfait avec un thé à la menthe.",
        accomp: []
      },
      {
        id: 6,
        category: "Boissons",
        name: "Thé à la menthe",
        price: 1500,
        img: "https://images.unsplash.com/photo-1498654200943-1088dd4438ae?q=80&w=1200&auto=format&fit=crop",
        desc: "Thé vert, menthe fraîche, sucre.",
        accompText: "Servi brûlant.",
        accomp: []
      }
    ];

    /*********************** Éléments ************************/
    const $ = sel => document.querySelector(sel);
    const filtersEl = $('#filters');
    const gridEl = $('#grid');
    const countEl = $('#cartCount');
    const overlay = $('#overlay');
    const drawer = $('#cartDrawer');
    const cartList = $('#cartList');
    const totalPriceEl = $('#totalPrice');
    const closeCartBtn = $('#closeCart');
    const openCartBtn = $('#openCart');
    const addMoreBtn = $('#addMore');
    const cancelBtn = $('#cancelOrder');
    const validateBtn = $('#validateOrder');
    const accompBlock = $('#accompBlock');
    const accompTitle = $('#accompTitle');
    const accompGrid = $('#accompGrid'); 
  

    /*********************** État ************************/
    let activeCategory = 'Tous';
    let cart = []; // {id, name, unitPrice, qty, hasAccomp, accompChoice:{id,name} | null}
    let selectedCartIndex = null; // index de la ligne en cours d'édition d'accompagnement
    let numeroTable = "A12"; // Simuler numéro de table récupéré via QR

    /*********************** Utils ************************/
    const formatPrice = n => `${n.toLocaleString('fr-FR')} F CFA`;

    function openDrawer(){ drawer.classList.add('open'); overlay.classList.add('show'); }
    function closeDrawer(){ drawer.classList.remove('open'); overlay.classList.remove('show'); selectedCartIndex=null; accompBlock.style.display='none'; }

    overlay.addEventListener('click', closeDrawer);
    closeCartBtn.addEventListener('click', closeDrawer);
    openCartBtn.addEventListener('click', openDrawer);
    document.addEventListener('keydown', (e)=>{ if(e.key==='Escape'){ closeDrawer(); }});

    /*********************** Filtres ************************/
    function buildFilters(){
      const cats = ['Tous', ...Array.from(new Set(DISHES.map(d=>d.category)))];
      filtersEl.innerHTML='';
      cats.forEach(cat=>{
        const b = document.createElement('button');
        b.className = 'filter-btn' + (cat===activeCategory?' active':'');
        b.textContent = cat; b.addEventListener('click', ()=>{ activeCategory=cat; buildFilters(); renderGrid(); });
        filtersEl.appendChild(b);
      });
    }

    /*********************** Grille de plats ************************/
    function renderGrid(){
      gridEl.innerHTML='';
      const list = activeCategory==='Tous'? DISHES : DISHES.filter(d=>d.category===activeCategory);
      list.forEach(d=>{
        const card = document.createElement('article');
        card.className='card';
        card.innerHTML = `
          <img src="${d.img}" alt="${d.name}"/>
          <div class="card-body">
            <div class="title">${d.name}</div>
            <p class="desc">${d.desc}</p>
            ${d.accompText ? `<p class="accomp-hint">${d.accompText}</p>` : ''}
            <div class="price">${formatPrice(d.price)}</div>
            <button class="add" aria-label="Ajouter ${d.name} au panier">
              <span>+ Ajouter au panier</span>
            </button>
          </div>`;
        card.querySelector('.add').addEventListener('click', ()=> addToCart(d));
        gridEl.appendChild(card);
      });
    }

    /*********************** Panier ************************/
    function addToCart(dish){
      const idx = cart.findIndex(it => it.id===dish.id && (!it.hasAccomp));
      if(idx>-1){ cart[idx].qty += 1; }
      else{
        cart.push({ id:dish.id, name:dish.name, unitPrice:dish.price, qty:1, hasAccomp: dish.accomp?.length>0, accompChoice:null, accompOptions: dish.accomp });
      }
      updateCartUI();
    }

    function removeAt(i){ cart.splice(i,1); updateCartUI(); }
    function inc(i){ cart[i].qty += 1; updateCartUI(); }
    function dec(i){ cart[i].qty = Math.max(1, cart[i].qty - 1); updateCartUI(); }

    function selectItemForAccomp(i){
      selectedCartIndex = i;
      const item = cart[i];
      if(item.hasAccomp && item.accompOptions.length){
        accompBlock.style.display='block';
        accompTitle.textContent = 'Choisissez un accompagnement (1)';
        accompGrid.innerHTML='';
        item.accompOptions.forEach(opt=>{
          const card = document.createElement('div');
          card.className='accomp-card' + (item.accompChoice?.id===opt.id ? ' active':'');
          card.title = opt.name;
          card.innerHTML = `<img src="${opt.img}" alt="${opt.name}">`;
          card.addEventListener('click', ()=>{ item.accompChoice = {id:opt.id,name:opt.name}; selectItemForAccomp(i); updateCartUI(false); });
          accompGrid.appendChild(card);
        });
      }else{
        accompBlock.style.display='none';
      }
    }

    function updateCartUI(rebuild=true){
      // Compteur
      const count = cart.reduce((s,it)=>s+it.qty,0);
      countEl.textContent = count;

      if(rebuild){
        cartList.innerHTML='';
        cart.forEach((it,i)=>{
          const row = document.createElement('div');
          row.className='cart-row';
          row.innerHTML = `
            <div class="row-main">
              <div class="row-title">${it.name}</div>
              <div class="row-meta">${it.accompChoice? 'Accompagnement : '+it.accompChoice.name : (it.hasAccomp? 'Accompagnement : à choisir' : 'Sans accompagnement')}</div>
              <div class="qty">
                <button aria-label="Diminuer" data-act="dec">−</button>
                <div class="count">${it.qty}</div>
                <button aria-label="Augmenter" data-act="inc">+</button>
                <button class="remove" data-act="rm">Retirer</button>
              </div>
            </div>
            <div class="row-actions">
              <div class="price-tag">${formatPrice(it.unitPrice * it.qty)}</div>
            </div>`;

          // listeners
          row.querySelector('[data-act="dec"]').addEventListener('click', ()=>dec(i));
          row.querySelector('[data-act="inc"]').addEventListener('click', ()=>inc(i));
          row.querySelector('[data-act="rm"]').addEventListener('click', ()=>removeAt(i));
          row.addEventListener('click', (e)=>{
            // éviter les conflits sur boutons
            if(e.target.closest('button')) return;
            selectItemForAccomp(i);
          });

          cartList.appendChild(row);
        });
      }

      // Total
      const total = cart.reduce((s,it)=> s + it.unitPrice * it.qty, 0);
      totalPriceEl.textContent = formatPrice(total);

      // Sélecteur d'accomp pour l'élément sélectionné
      if(selectedCartIndex!==null){ selectItemForAccomp(selectedCartIndex); }
    }

    // Actions footer
    addMoreBtn.addEventListener('click', ()=>{ closeDrawer(); });
    cancelBtn.addEventListener('click', ()=>{ cart=[]; updateCartUI(); closeDrawer(); });
     validateBtn.addEventListener('click', ()=>{
    let details = "";
    
    cart.forEach(item => {
       total = cart.reduce((s,it)=> s + it.unitPrice * it.qty, 0);
      details += `
        <div style="margin-bottom:10px;">
          <b>${item.name}</b> (x${item.qty}) - ${item.unitPrice * item.qty}F CFA
          <br><i>Commentaire :</i> ${item.commentaire}
          <br><i>Accompagnements :</i> ${item.accompChoice}
        </div>
      `;
    });
    details += `<hr><b>Total : ${total}F CFA</b>`;
    document.getElementById("resume-details").innerHTML = details;
    const popupResume = document.getElementById("popup-resume").style.display = "flex";
    document.getElementById("table-number").innerText = numeroTable;
    if(popupResume){
        document.getElementById("cartDrawer").style.display = "none";
    }
    });
   

  // Annuler commande
  function cancelCommande() {
    document.getElementById("popup-resume").style.display = "none";
    cart=[]; 
    updateCartUI(); closeDrawer();
    document.getElementById("cartDrawer").style.display = "flex";
  }

  // Confirmer commande
  function confirmCommande() {
    document.getElementById("popup-resume").style.display = "none";
    document.getElementById("progress").style.display = "block";
    document.getElementById("popup-infoCommande").style.display = "flex";

  }
  //Barre de Progression
  function Barre(){
    let steps = ["Attente de confirmation", "Commande reçue", "Commande en cours de préparation", "Commande prête"];
    const message = document.getElementById("message");
    message.textContent = "Votre commande est en cours, veuillez patienter...";
    let i = 0;
    let interval = setInterval(() => {
      document.getElementById("progress-text").innerText = steps[i];
      i++;
      if (i >= steps.length) clearInterval(interval);
       window.onbeforeunload = function (e) {
        e.preventDefault();
        e.returnValue = "La commande est en cours. Vous ne pouvez pas recharger la page maintenant.";
        return e.returnValue;
       }
    }, 
    2000);
     // changer toutes les 2 secondes
    document.getElementById("popup-infoCommande").style.display = "none";
    document.getElementById("grid").style.display = "none";
    cart=[]; updateCartUI(); closeDrawer();
  }




    /*********************** Init ************************/
    buildFilters();
    renderGrid();
    updateCartUI();
  </script>
</body>
</html>
