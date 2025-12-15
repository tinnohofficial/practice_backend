import jwt from "jsonwebtoken"

export default (req, res, next) => {
    try {
        const token = req.headers.authorization.split(" ")[1]
        if (!token) {
            throw {message: 'No token in Authorization header'}
        }
        const user_payload = jwt.verify(token, process.env.JWT_SECRET)
        req.user = user_payload
        next();
    } catch (err) {
        res.status(401).json({message: err.message})
    }
}