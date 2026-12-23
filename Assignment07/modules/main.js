const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true
})

async function getAllModules() {
    try {
        const [rows] = await db.execute("SELECT * FROM modules")
        return rows
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}

// -------------------------------------------


async function getModuleById(moduleId) {
    try {
        const sql = "SELECT * FROM modules WHERE module_id = ?"
        const [rows] = await db.execute(sql, [moduleId])
        return rows[0] || null
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}

// -------------------------------------------


async function getModulesByCourse(courseId) {
    try {
        const sql = "SELECT * FROM modules WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}

// -------------------------------------------


async function createModule(moduleId, courseId, moduleName, description, plannedHours) {
    try {
        const sql = "INSERT INTO modules (module_id, course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?, ?)"
        const [result] = await db.execute(sql, [moduleId, courseId, moduleName, description, plannedHours])
        return moduleId
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}

// -------------------------------------------


async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const sql = "UPDATE modules SET module_name = ?, description = ?, planned_hours = ? WHERE module_id = ?"
        const [result] = await db.execute(sql, [moduleName, description, plannedHours, moduleId])
        return result.affectedRows
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}

// -------------------------------------------


async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "UPDATE modules SET status = ? WHERE module_id = ?"
        const [result] = await db.execute(sql, [status, moduleId])
        return result.affectedRows
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}

async function deleteModule(moduleId) {
    try {
        const sql = "DELETE FROM modules WHERE module_id = ?"
        const [result] = await db.execute(sql, [moduleId])
        return result.affectedRows
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}

function displayModules(modules) {
    for (const module of modules) {
        console.log(
            module.module_id,
            module.course_id,
            module.module_name,
            module.planned_hours,
            module.status
        );
    }
}




// =========== main ===================




async function main() {
    try {
        // const modules = await getAllModules();

        // displayModules(modules)


        // -------------------------------------------------


        // const module = await getModuleById(5);
        // console.log(
        //     module.module_id,
        //     module.course_id,
        //     module.module_name,
        //     module.planned_hours,
        //     module.status
        // );


        // -------------------------------------------------


        // const modules = await getModulesByCourse(6);
        // displayModules(modules)


        // -------------------------------------------------


        // const newId = await createModule(100, 100, "Introduction", "Getting started", 5);
        // console.log("Inserted Module ID: ", newId);
        // const modules = await getAllModules();

        // displayModules(modules)


        // -------------------------------------------------


        // console.log("---- Before Update ----")
        // const modulesBefore = await getAllModules()
        // displayModules(modulesBefore)

        // const affected = await updateModule(100, "Express Routing", "Routes and middleware", 8)
        // console.log("Rows Affected: ", affected)

        // console.log("---- After Update ----")
        // const modulesAfter = await getAllModules()
        // displayModules(modulesAfter)


        // -------------------------------------------------


        // console.log("---- Before Status Update ----")
        // const modulesBefore = await getAllModules()
        // displayModules(modulesBefore)

        // const affected = await updateModuleStatus(100, "ONGOING")
        // console.log("Rows Affected: ", affected)

        // console.log("---- After Status Update ----")
        // const modulesAfter = await getAllModules()
        // displayModules(modulesAfter)


        // -------------------------------------------------


        console.log("---- Before Delete ----")
        const modulesBefore = await getAllModules()
        displayModules(modulesBefore)

        const affected = await deleteModule(6)
        console.log("Rows Affected: ", affected)

        console.log("---- After Delete -----")
        const modulesAfter = await getAllModules()
        displayModules(modulesAfter)

    } catch (err) {
        console.log("ERROR: ", err)
    } finally {
        await db.end()
    }
}

main()