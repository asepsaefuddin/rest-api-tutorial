const express = require('express');
const ControllerAnime = require('../controllers/Controller.Anime');
const router = express.Router();

// read
router.get('/', ControllerAnime.getAllAnime)
router.get('/:_id', ControllerAnime.getById)
// tambah
router.post('/', ControllerAnime.postData)
// update
router.put('/:_id', ControllerAnime.updateData)
// delete
router.delete('/:_id', ControllerAnime.deleteData)


module.exports = router