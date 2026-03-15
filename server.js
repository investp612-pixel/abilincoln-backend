const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const SETTINGS_FILE = path.join(__dirname, 'settings.json');

// Default settings (if file doesn't exist)
const defaultSettings = {
  bank_name: "Opay",
  bank_account: "8066278547",
  account_holder: "Asipa Iyabo Bunmi",
  prices: {
    "Vehicle Documents Processing": 25000,
    "Fancy Plate Number": 150000,
    "Dealer Number": 85000,
    "Driver Licence": 15000,
    "International Driver’s Licence": 45000,
    "Plate Number Replacement": 18000,
    "Tinted Permit (Tinted Glass Permit)": 35000,
    "ECMR (Electronic Central Motor Registry)": 12000
  }
};

// Load settings (create file if missing)
if (!fs.existsSync(SETTINGS_FILE)) {
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(defaultSettings, null, 2));
}

// Password (change this to something strong!)
const ADMIN_PASSWORD = "Emmanuel@8852";   // ← CHANGE THIS!

// GET settings (used by services.html and payment.html)
app.get('/api/settings', (req, res) => {
  const settings = JSON.parse(fs.readFileSync(SETTINGS_FILE));
  res.json(settings);
});

// POST update settings (used by edit.html)
app.post('/api/settings', (req, res) => {
  const { password, bank_name, bank_account, account_holder, prices } = req.body;

  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Wrong password" });
  }

  const newSettings = {
    bank_name,
    bank_account,
    account_holder,
    prices
  };

  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(newSettings, null, 2));
  res.json({ success: true, message: "Settings updated for everyone!" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});