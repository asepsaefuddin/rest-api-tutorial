const express = require('express');
const ControllerAnime = require('../controllers/Controller.Anime');
const autentication = require('../middleware/auth');
const router = express.Router();

router.use(autentication)
// read
router.get('/',  ControllerAnime.getAllAnime)
router.get('/:_id', ControllerAnime.getById)
// tambah
// router.use(autentication)
router.post('/', ControllerAnime.postData)
// update
router.put('/:_id', ControllerAnime.updateData)
// delete
router.delete('/:_id', ControllerAnime.deleteData)


module.exports = router