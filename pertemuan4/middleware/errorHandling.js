function errorHandler(err, req, res, next){
    console.log(err);
    //  res.status(200).json(anime)
    let statusCode = err.status || 500;
    let message = err.message || "Internal Server Error";

    switch (statusCode) {
        case 404:
            message = err.message || "Not Found";
            break;
        case 401:
            message = err.message || "Unauthorized";
            break;
        default:
            message = err.message || "Internal Server Error";
            break;
    }

    res.status(statusCode).json({error: message})
}

module.exports = errorHandler;