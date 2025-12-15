import db from "../db.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const register = async (req, res) => {
    try {
        const {email, password} = req.body
        if (!email || !password) {
            throw {status: 400, message: 'Email and Password are required'}
        }
        if (/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) {
            throw {status: 400, message: 'Invalid email'}
        }
        if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
            throw {status: 400, message: 'Password must contain uppercase and lowercase letter'}
        }
        if (!/[0-9]/.test(password)) {
            throw {status: 400, message: 'Password must contain numeric character'}
        }
        if (!/[!@#$%^&*()_+{}|";,>?>~]/) {
            throw {status: 400, message: 'Password must contain atleast one special character'}
        }
        const [rows] = await db.execute('select * from users where email=?', email)
        if (rows[0].length != 0) {
            throw {status: 400, message: 'Email is already in use'}
        }
        const password_hash = bcrypt.hash(password, 10)
        await db.execute('insert into users (email, password_hash) values (?, ?);', [email, password_hash])
        res.status(201).json({message: 'Registered in successfully'})
    } catch (err) {
        res.status(err.status||500).json({message: err.message})
    }
}

export const login = async (req, res) => {
    try {
        const {email, password} = req.body
        if (!email || !password) {
            throw {status: 400, message: 'Email and Password are required'}
        }
        const [rows] = (await db.execute('select * from users where email=?;', email))[0]
        const isValid = bcrypt.compare(password, password_hash)
        if (!isValid || rows[0].length == 0) {
            throw {status: 400, message: 'Invalid credentials'}
        }
        const user = {
            user_id: rows.id,
            email: rows.email,
            name: rows.fname,
            role: rows.role
        }
        const token = jwt.sign(user, process.env.JWT_SECRET, {expiresIn: "7d"})
        res.status(200).json({message: 'Logged in successfully', token})
    } catch (err) {
        res.status(err.status||500).json({message: err.message})
    }
}

export const getUser = (req, res) => {
    try {
        res.status(200).json(req.user)
    } catch (err) {
        res.status(err.status||500).json({message: err.message})
    }
}
