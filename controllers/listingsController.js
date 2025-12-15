import db from "../db.js"

export const getListings = async (req, res) => {
    try {
        const [rows] = await db.execute('select * from listings;');
        res.status(200).json(rows)
    } catch (err) {
        res.status(err.status||400).json({message: err.message})
    }
}

export const createListing = async (req, res) => {
    try {
        const {title, department, location, salary} = req.body;
        if (!title || !department || !location || !salary) {
            throw {status: 400, message: 'Missing required fields'}
        }
        await db.execute('insert into listings (title, department, location, salary) values (?, ?, ?, ?);', 
            [title, department, location, salary])
        res.status(201).json({message: "Listing created succesfully"})
    } catch (err) {
        res.status(err.status||400).json({message: err.message})
    }
}

export const updateListing = async (req, res) => {
    try {
        const {title, department, location} = req.body;
        if (title) await db.execute('update listings set title=?;', [title])
        if (department) await db.execute('update listings set department=?;', [department])
        if (location) await db.execute('update listings set location=?;', [location])
        res.status(200).json({message: 'Listing updated succesfully'})
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}


export const deleteListing = async (req, res) => {
    try {
        const {id} = req.params
        await db.execute('delete from listings where id=?;', [id])
        res.status(204).json({message: "Deleted Listing successfully"})
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}
