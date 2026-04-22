const { hashPassword, comparePassword } = require("../middleware/bcrypt");
const { signToken } = require("../middleware/jwt");
const AuthModel = require("../models/auth");

class ControllerAuth{
    static async register(req,res,next){
        try {
            const {email, password} = req.body;
            const hashPass = hashPassword(password)
            const newUser = {
                email, password: hashPass
            }
            const user = await AuthModel.register(newUser);
            res.status(201).json({user})
        } catch (error) {
            next(error)
        }
    }
    static async login(req,res,next){
        try {
            const {email, password} = req.body;
            const isEmail = await AuthModel.isMail(email)
            if(!isEmail) throw {status: 404, message: 'no email registered'}
            const isValid = comparePassword(password, isEmail.password)
            if(!isValid) throw {status: 401, message: 'Not Validate'}
            if (isValid) {
                const token = signToken(isEmail);
                res.status(200).json({access_token: token})
            }
        } catch (error) {
            next(error)
        }
    }
}

module.exports = ControllerAuth