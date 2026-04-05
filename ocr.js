const fs = require('fs');
const path = require('path');
const Tesseract = require('tesseract.js');

const imgDir = path.join(__dirname, 'images');
const files = fs.readdirSync(imgDir).filter(f => f.endsWith('.jpg') || f.endsWith('.png'));

async function processImages() {
  console.log(`Found ${files.length} images. Starting OCR...`);
  const results = {};
  
  // To avoid memory issues, we'll process 5 at a time
  for (let i = 0; i < files.length; i += 5) {
    const chunk = files.slice(i, i + 5);
    const promises = chunk.map(async file => {
      try {
        const result = await Tesseract.recognize(
          path.join(imgDir, file),
          'eng'
        );
        // Clean text and take first 50 chars to get the Title
        const text = result.data.text.replace(/\n/g, ' ').substring(0, 150).trim();
        return { file, text };
      } catch (err) {
        return { file, text: "ERROR" };
      }
    });
    
    const parsed = await Promise.all(promises);
    for (const p of parsed) {
      console.log(`[${p.file}]:`, p.text);
      results[p.file] = p.text;
    }
  }
  
  fs.writeFileSync('ocr_results.json', JSON.stringify(results, null, 2));
  console.log("OCR complete.");
}

processImages();
