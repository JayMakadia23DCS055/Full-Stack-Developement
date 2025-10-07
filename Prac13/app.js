const express = require('express');
const path = require('path');
const { body, validationResult } = require('express-validator');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false })); // parse form-encoded POST bodies
app.use(express.static(path.join(__dirname, 'public')));

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

const amountPattern = /^\d+(\.\d{1,2})?$/; 

app.get('/', (req, res) => {
  res.render('form', {
    data: { income1: '', income2: '' },
    errors: []
  });
});

app.post(
  '/calculate',
  [
    body('income1')
      .trim()
      .notEmpty().withMessage('Income from Source A is required.')
      .bail()
      .matches(amountPattern).withMessage('Source A must be a number with up to 2 decimals.')
      .bail()
      .isFloat({ min: 0, max: 1e12 }).withMessage('Source A must be between 0 and 1,000,000,000,000.'),
    body('income2')
      .trim()
      .notEmpty().withMessage('Income from Source B is required.')
      .bail()
      .matches(amountPattern).withMessage('Source B must be a number with up to 2 decimals.')
      .bail()
      .isFloat({ min: 0, max: 1e12 }).withMessage('Source B must be between 0 and 1,000,000,000,000.')
  ],
  (req, res) => {
    const errors = validationResult(req);
    const { income1, income2 } = req.body;

    if (!errors.isEmpty()) {
      return res.status(400).render('form', {
        data: { income1, income2 },
        errors: errors.array()
      });
    }

    const a = parseFloat(income1);
    const b = parseFloat(income2);
    const total = a + b;

    res.render('result', {
      income1Raw: income1,
      income2Raw: income2,
      income1Formatted: currency.format(a),
      income2Formatted: currency.format(b),
      totalFormatted: currency.format(total)
    });
  }
);

app.use((req, res) => {
  res.status(404).render('form', {
    data: { income1: '', income2: '' },
    errors: [{ msg: 'Page not found. Please use the form below.' }]
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
