import dotenv from "dotenv"

dotenv.config()

function handleError(err, req, res, next) {
    const environment = process.env.NODE_ENVIRONMENT || process.env.NODE_ENV
    const statusCode = err.status || 500

    const response = {
        message: err.message
    }

    if (environment === "development") {
        response.stack = err.stack
    }
    
    res.status(statusCode).json(response)
}

export default handleError;