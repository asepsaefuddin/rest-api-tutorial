const { verifyToken } = require("./jwt");

async function autentication(req,res,next){
    try {
        const authHeader = req.headers.authorization;
        if(!authHeader) throw {status: 404, message: 'no header'}
        // [<Barer>, <token>]
        const token = authHeader.split(' ')[1];
        if(!token) throw {status: 404, message: 'No Token'}
        const decode = verifyToken(token);
        req.user = decode;
        next()
    } catch (error) {
        next(error)
    }
}

module.exports = autentication