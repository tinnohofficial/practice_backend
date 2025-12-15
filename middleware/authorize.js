export default (expectedRole) => (req, res, next) => {
    try {
        const role = req.user.role
        if (role != expectedRole) {
            throw {message: 'Unauthorized'}
        }
        next()
    } catch (err) {
        res.status(401).json(err.message)
    }
}