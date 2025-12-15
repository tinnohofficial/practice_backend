import {readFile} from "fs/promises"
import db from "../db.js"

try {
    const sql = await readFile('db_ops/createTables.sql', 'utf8')
    await db.execute('drop table if exists applications, listings, users')
    await db.query(sql)
    console.log("Created tables successfully!")
} catch (err) {
    console.log(err.message)
} finally {
    process.exit(0)
}