import db from "../db.js"
import {writeFile} from "fs/promises"
import path from "path"

export const getApplications = async (req, res) => {
    try {
        const [rows] = await db.execute('select * from applications;');
        res.status(200).json(rows)
    } catch (err) {
        res.status(err.status||400).json({message: err.message})
    }
}

export const createApplication = async (req, res) => {
    try {
        const chunks = []
        const {fname, lname, email, pos_id} = req.body;
        if (!fname || !lname || !email || !pos_id) {
            throw {status: 400, message: 'Missing required fields'}
        }
        if (/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) {
            throw {status: 400, message: 'Invalid email'}
        }
        req.on('data', chunk => {
            chunks.push(chunk)
        })
        req.on('end', async () => {
            const buffer = Buffer.concat(chunks)
            const fileName = date().toString()
            const filePath = path.join('uploads', fileName)
            await writeFile(filePath, buffer)
        })
        await db.execute('insert into applications (fname, lname, email, pos_id, user_id, resume) values (?, ?, ?, ?, ?, ?);', 
            [fname, lname, email, pos_id, req.user.userId, fileName])
        res.status(201).json({message: "Application created succesfully"})
    } catch (err) {
        res.status(err.status||400).json({message: err.message})
    }
}

export const updateApplication = async (req, res) => {
    try {
        const {fname, lname, email} = req.body;
        if (fname) await db.execute('update applications set fname=?;', [fname])
        if (lname) await db.execute('update applications set lname=?;', [lname])
        if (email) await db.execute('update applications set email=?;', [email])
        res.status(200).json({message: 'Application updated succesfully'})
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}


export const deleteApplication = async (req, res) => {
    try {
        const {id} = req.params
        await db.execute('delete from applications where id=?;', [id])
        res.status(204).json({message: "Deleted application successfully"})
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}
