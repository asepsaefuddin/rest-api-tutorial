const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('belajar rest api')
})
router.get('/movie', (req, res) => {
  res.send('kumpulan movie')
})

module.exports = router