const express = require('express');
const autentication = require('../middleware/auth');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('belajar rest api')
})
router.use('/auth', require('./auth'))
router.use(autentication)
router.use('/anime', require('./anime'))



module.exports = router