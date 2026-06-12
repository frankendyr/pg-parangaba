const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');
const puppeteer = require('puppeteer');

// Ler dados das famílias
const dataPath = path.join(__dirname, '../site/src/data/families.js');
let rawData = fs.readFileSync(dataPath, 'utf8');
rawData = rawData.replace('export const families =', 'module.exports =');
const tmpPath = path.join(__dirname, 'temp_families.js');
fs.writeFileSync(tmpPath, rawData);
const families = require('./temp_families');

const baseUrl = 'https://pg-parangaba.vercel.app/familia';
const imageBase = 'file://' + path.join(__dirname, '../site/public');

async function generatePDF() {
  let html = `
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@600;800&family=Inter:wght@400;600&display=swap');
        
        * { box-sizing: border-box; }
        body { 
          margin: 0; 
          padding: 0; 
          font-family: 'Inter', sans-serif;
          background: white;
        }
        .page {
          width: 210mm;
          height: 297mm;
          padding: 10mm;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-template-rows: repeat(3, 1fr);
          gap: 10mm;
          page-break-after: always;
        }
        .frame {
          border: 4px solid;
          border-image-slice: 1;
          border-width: 5px;
          border-image-source: linear-gradient(135deg, #E65100, #F59E0B, #E65100);
          border-radius: 16px;
          padding: 3px;
          background: linear-gradient(135deg, #E65100, #F59E0B);
          display: flex;
        }
        .frame-inner {
          background: white;
          width: 100%;
          height: 100%;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 15px;
          text-align: center;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }
        .photo-wrapper {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          overflow: hidden;
          margin-bottom: 12px;
          border: 3px solid #FFF3E0;
          box-shadow: 0 4px 8px rgba(230, 81, 0, 0.2);
        }
        .photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
        }
        .title {
          font-family: 'Outfit', sans-serif;
          font-size: 16px;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 10px 0;
          flex-grow: 1;
          display: flex;
          align-items: center;
        }
        .qr-wrapper {
          width: 90px;
          height: 90px;
          padding: 4px;
          background: white;
          border: 2px solid #F3F4F6;
          border-radius: 8px;
        }
        .qr-wrapper img {
          width: 100%;
          height: 100%;
        }
        .subtitle {
          font-size: 10px;
          color: #E65100;
          margin-top: 6px;
          font-weight: 600;
          text-transform: uppercase;
        }
      </style>
    </head>
    <body>
  `;

  let cardsHTML = '';

  for (const family of families) {
    const url = baseUrl + '/' + family.id;
    const qrDataUrl = await QRCode.toDataURL(url, { errorCorrectionLevel: 'H', margin: 1 });
    
    let imgTag = '';
    if (family.image) {
      try {
        const imageAbsPath = path.join(__dirname, '../site/public', family.image);
        const imageBuffer = fs.readFileSync(imageAbsPath);
        let ext = path.extname(imageAbsPath).substring(1);
        if (ext === 'jpg') ext = 'jpeg';
        const base64Image = imageBuffer.toString('base64');
        const dataUrl = `data:image/${ext};base64,${base64Image}`;
        imgTag = `<img src="${dataUrl}" class="photo" />`;
      } catch (e) {
        console.error("Error loading image for " + family.title, e);
        imgTag = `<div class="photo" style="background:#f0f0f0; display:flex; align-items:center; justify-content:center; color:#999; font-size:12px;">Erro na Foto</div>`;
      }
    } else {
      imgTag = `<div class="photo" style="background:#f0f0f0;"></div>`;
    }

    cardsHTML += `
      <div class="frame">
        <div class="frame-inner">
          <div class="photo-wrapper">
            ${imgTag}
          </div>
          <h2 class="title">${family.title}</h2>
          <div class="qr-wrapper">
            <img src="${qrDataUrl}" />
          </div>
          <div class="subtitle">Acesse o Perfil</div>
        </div>
      </div>
    `;
  }

  // Dividir em páginas (9 por página)
  const cards = cardsHTML.match(/<div class="frame">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/g) || [];
  
  for (let i = 0; i < cards.length; i += 9) {
    html += '<div class="page">';
    html += cards.slice(i, i + 9).join('');
    html += '</div>';
  }

  html += `
    </body>
    </html>
  `;

  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  await page.pdf({
    path: 'molduras_familias.pdf',
    format: 'A4',
    printBackground: true,
    margin: { top: '0', right: '0', bottom: '0', left: '0' }
  });

  await browser.close();
  fs.unlinkSync(tmpPath); // Limpar arquivo temporário
  console.log('PDF gerado com sucesso: molduras_familias.pdf');
}

generatePDF().catch(console.error);
