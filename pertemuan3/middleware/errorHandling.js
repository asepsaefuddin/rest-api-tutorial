function errorHandler(err, req, res, next){
    console.log(err);
    //  res.status(200).json(anime)
    let statusCode = err.status || 500;
    let message = err.message || "Internal Server Error";

    res.status(statusCode).json({error: message})
}

module.exports = errorHandler;