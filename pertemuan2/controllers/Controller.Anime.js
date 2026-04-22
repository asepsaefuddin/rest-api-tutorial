const Anime = require("../models/anime")

class ControllerAnime{
    // controller fokus ke req dan res aja
    static async getAllAnime(req,res){
        try {
            const anime = await Anime.getAllAnime();
            res.status(200).json(anime)
        } catch (error) {
            console.error(error)
        }
    }
    // buat by id
    static async getById(req,res){
        try {
            const {_id} = req.params;
            const anime = await Anime.getById(_id);
            res.status(200).json(anime)
        } catch (error) {
            console.log(error)
        }
    }
    // tambah
    static async postData(req,res){
        try {
            const {title,author,studio,image} = req.body;
            await Anime.postData(title,author,studio,image)
            res.status(201).json({message: 'berhasil menambah'})
        } catch (error) {
            console.log(error)
        }
    }
    // update
    static async updateData(req,res){
        try {
            const {_id} = req.params;
            const {title,author,studio,image} = req.body;
            await Anime.updateData(_id,title,author,studio,image)
            res.status(200).json({message: `berhasil merubah data id ${_id}`})
        } catch (error) {
            console.log(error)
        }
    }
    // delete
    static async deleteData(req,res){
        try {
            const {_id} = req.params;
            await Anime.deleteData(_id);
            res.status(200).json({message: `berhasil menghapus data id ${_id}`})
        } catch (error) {
            console.log(error)
        }
    }
}

module.exports = ControllerAnime