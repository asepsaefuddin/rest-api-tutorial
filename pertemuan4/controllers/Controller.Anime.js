const Anime = require("../models/anime")

class ControllerAnime{
    // controller fokus ke req dan res aja
    static async getAllAnime(req,res,next){
        try {
            const anime = await Anime.getAllAnime();
            res.status(200).json(anime)
        } catch (error) {
            next(error)
        }
    }
    // buat by id
    static async getById(req,res,next){
        try {
            const {_id} = req.params;
            const anime = await Anime.getById(_id);
            if(!anime) throw {status: 404, message: 'Anime tidak di temukan'}
            res.status(200).json(anime)
        } catch (error) {
            next(error)
        }
    }
    // tambah
    static async postData(req,res,next){
        try {
            const {title,author,studio,image} = req.body;
            await Anime.postData(title,author,studio,image)
            res.status(201).json({message: 'berhasil menambah'})
        } catch (error) {
            next(error)
        }
    }
    // update
    static async updateData(req,res,next){
        try {
            const {_id} = req.params;
            const {title,author,studio,image} = req.body;
            let anime = await Anime.updateData(_id,title,author,studio,image)
            if(anime.matchedCount === 0) throw {status: 404, message: 'anime tidak ditemukan'}
            res.status(200).json({message: `berhasil merubah data id ${_id}`})
        } catch (error) {
            next(error)
        }
    }
    // delete
    static async deleteData(req,res,next){
        try {
            const {_id} = req.params;
            let anime = await Anime.deleteData(_id);
            if(anime.deletedCount === 0) throw {status: 404, message: "Anime tidak ditemukan"}
            res.status(200).json({message: `berhasil menghapus data id ${_id}`})
        } catch (error) {
            next(error)
        }
    }
}

module.exports = ControllerAnime