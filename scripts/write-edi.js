#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { generateInvoiceEDI } = require('../dist/ediGenerator');

// Simple runner: write EDI to outputs/invoice-<timestamp>.edi
(async () => {
  try {
    const outDir = path.join(__dirname, '..', 'outputs');
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

    // Use provided argv JSON string or default
    const arg = process.argv[2];
    let opts = {};
    if (arg) {
      try {
        opts = JSON.parse(arg);
      } catch (e) {
        console.warn('Could not parse input JSON; ignoring and using defaults.');
      }
    }

    const edi = generateInvoiceEDI(opts);
    const filename = `invoice-${Date.now()}.edi`;
    const outPath = path.join(outDir, filename);

    fs.writeFileSync(outPath, edi, 'utf-8');
    console.log('✅ Wrote EDI file to', outPath);
  } catch (err) {
    console.error('Error generating EDI file:', err.message);
    process.exit(1);
  }
})();
