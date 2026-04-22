const database = require('../config/mongodb')
class AuthModel{
    static async register(newUser){
        try {
            const db = await database();
            const users = db.collection('users');
            return users.insertOne(newUser)
        } catch (error) {
            console.log(error)
        }
    }
    static async isMail(email){
        try {
            const db = await database();
            const users = db.collection('users');
            return users.findOne({email})
        } catch (error) {
            console.log(error)
        }
    }
}

module.exports = AuthModel