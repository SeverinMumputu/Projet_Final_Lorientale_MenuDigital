<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>QR Code Restaurant</title>
  <style>
    body {
      font-family: 'Poppins', sans-serif;
      background: #0b3b66;
      color: white;
      text-align: center;
      padding: 20px;
    }
    h1 {
      margin-bottom: 20px;
    }
    canvas {
      margin: 20px auto;
      display: block;
      background: white;
      padding: 10px;
      border-radius: 12px;
    }
    button {
      margin: 10px;
      padding: 12px 20px;
      border: none;
      border-radius: 12px;
      background: #ff9800;
      color: white;
      font-weight: bold;
      cursor: pointer;
      transition: 0.3s;
    }
    button:hover {
      background: #e68900;
    }
    /* Étape B : fade-in */
    .fade-container {
      opacity: 0;
      transition: opacity 1.5s ease-in;
      margin-top: 30px;
    }
    .fade-container.show {
      opacity: 1;
    }
    .logo {
      width: 150px;
      height: auto;
      margin-bottom: 20px;
    }
  </style>
</head>
<body>
  <h1>QR Code pour la table</h1>
  <input type="number" id="tableNumber" placeholder="Numéro de table" min="1" style="padding:8px;border-radius:8px;">
  <button onclick="generateQR()">Générer QR Code</button>
  
  <canvas id="qrcode"></canvas>
  <button id="downloadBtn" style="display:none;" onclick="downloadQR()">Télécharger QR Code</button>

  <!-- Étape B : logo + boutons -->
  <div id="fadeSection" class="fade-container">
    <img src="logo.png" alt="Logo Restaurant" class="logo">
    <div>
      <button onclick="alert('Explorer menu')">Explorer Menu</button>
      <button onclick="alert('Donner un avis')">Donner un Avis</button>
    </div>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/qrcode/build/qrcode.min.js"></script>
  <script>
    let tableNum = "";

    function generateQR() {
      tableNum = document.getElementById("tableNumber").value;
      if (!tableNum) {
        alert("Veuillez entrer le numéro de table !");
        return;
      }
      const canvas = document.getElementById("qrcode");
      const url = `https://monrestaurant.com/table/${tableNum}`;
      QRCode.toCanvas(canvas, url, { width: 200 }, function (error) {
        if (error) console.error(error);
        else {
          document.getElementById("downloadBtn").style.display = "inline-block";
        }
      });
    }

    function downloadQR() {
      const canvas = document.getElementById("qrcode");
      const link = document.createElement("a");
      link.download = `QR_Table_${tableNum}.png`;
      link.href = canvas.toDataURL();
      link.click();
    }

    // Simulation du scan réussi → affiche logo + boutons
    function simulateScan() {
      const fadeSection = document.getElementById("fadeSection");
      fadeSection.classList.add("show");
    }

    // Simule un scan automatique après 4s (à remplacer par ton vrai scan)
    setTimeout(simulateScan, 4000);
  </script>
</body>
</html>
