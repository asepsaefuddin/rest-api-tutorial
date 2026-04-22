const database = require('../config/mongodb')
const {ObjectId} = require('mongodb')
class Anime{
    static async getAllAnime(){
        try {
            const db = await database();
            const anime = db.collection('anime');
            return anime.find({}).toArray()
        } catch (error) {
            console.log(error)
        }
    }
    static async getById(id){
        try {
            const db = await database();
            const anime = db.collection('anime');
            return anime.findOne({_id: new ObjectId(id)})
        } catch (error) {
            console.log(error)
        }
    }
    static async postData(title,author,studio,image){
        try {
            const db = await database();
            const anime = db.collection('anime');
            return anime.insertOne({title,author,studio,image});
        } catch (error) {
            console.log(error)
        }
    }
    /*
    db.collection.updateOne(
   <query>,
   { $set: { status: "D" }, $inc: { quantity: 2 } },
   ...
)
    */ 
    static async updateData(_id, title,author,studio,image){
        try {
            const db = await database();
            const anime = db.collection('anime');
            let updateAnime = {};
            if(title !== undefined) updateAnime.title = title
            if(author !== undefined) updateAnime.author = author
            if(studio !== undefined) updateAnime.studio = studio
            if(image !== undefined) updateAnime.image = image
            return anime.updateOne(
                {_id: new ObjectId(_id)},
                {$set: updateAnime}
            );
        } catch (error) {
            console.log(error)
        }
    }
    static async deleteData(id){
        try {
            const db = await database();
            const anime = db.collection('anime');
            return anime.deleteOne({_id: new ObjectId(id)})
        } catch (error) {
            console.log(error)
        }
    }
}

module.exports = Anime