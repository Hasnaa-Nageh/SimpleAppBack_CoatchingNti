const express = require('express');
const Item = require('../models/item.model');

const router = express.Router();

router.get('/', async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

module.exports = router;
