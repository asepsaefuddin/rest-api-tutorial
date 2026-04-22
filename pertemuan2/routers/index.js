const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('belajar rest api')
})
router.use('/anime', require('./anime'))



module.exports = router