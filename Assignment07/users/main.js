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

async function getAllUsers() {
    try {
        const [rows] = await db.execute("SELECT * FROM users")
        return rows
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}


// -------------------------------------------


// async function getUserById(userId) {
//     try {
//         const sql = "SELECT * FROM users where user_id = ?"
//         const [rows, cols] = await db.execute(sql, [userId])
//         return rows[0] || null
//     } catch (err) {
//         console.log("Error: ", err)
//         throw err
//     }
// }


// -------------------------------------------


// async function getUserByEmail(email) {
//     try {
//         const sql = "SELECT * FROM users WHERE email = ?"
//         const [rows] = await db.execute(sql, [email])
//         return rows[0] || null
//     } catch (err) {
//         console.log("ERROR:", err)
//         throw err
//     }
// }


// -------------------------------------------


// async function createUser(user_id, name, email, password, phone, designation, role, status) {
//     try {
//         const sql = "INSERT INTO users values(?, ?, ?, ?, ?, ?, ?, ?)"
//         const [result] = await db.execute(sql, [user_id, name, email, password, phone, designation, role, status])
//         return result.affectedRows
//     } catch (err) {
//         console.log("ERROR:", err)
//         throw err
//     }
// }

// async function updateUser(userId, name, phone, designation) {
//     try {
//         const sql = "UPDATE users SET name = ?, phone = ?, designation = ? where user_id = ?"
//         const [result] = await db.execute(sql, [name, phone, designation, userId])
//         return result.affectedRows
//     } catch (err) {
//         console.log("Error: ", err)
//         throw err
//     }
// }

// async function updateUserStatus(userId, status) {
//     try {
//         const sql = "UPDATE users SET status = ? WHERE user_id = ?"
//         const [result] = await db.execute(sql, [status, userId])
//         return result.affectedRows
//     } catch (err) {
//         console.log("Error: ", err)
//         throw err
//     }
// }

async function deleteUser(userId) {
    try {
        const sql = "DELETE FROM users WHERE user_id = ?"
        const [result] = await db.execute(sql, [userId])
        return result.affectedRows
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}

function displayUsers(users) {
    for (const user of users) {
        console.log(
            user.user_id,
            user.name,
            user.email,
            user.role,
            user.status
        );
    }
}




// =========== main ===================




async function main() {
    try {
        // const users = await getAllUsers();

        // displayUsers(users)


        // -------------------------------------------------


        // const user = await getUserById(7);
        // console.log(
        //     user.user_id,
        //     user.name,
        //     user.email,
        //     user.role,
        //     user.status
        // );

        // -------------------------------------------------


        // const user = await getUserByEmail("abc@gmail.com");
        // console.log(
        //     user.user_id,
        //     user.name,
        //     user.email,
        //     user.role,
        //     user.status
        // );


        // -------------------------------------------------

        // const affected = await createUser(100, "user1", "user1@gmail.com", "pass156", "9912346655", "student", "STAFF", "INACTIVE");
        // console.log("Rows Affected: ", affected);
        // const users = await getAllUsers();

        // displayUsers(users)


        // -------------------------------------------------


        // console.log("---- Before ----")
        // const usersBefore = await getAllUsers()
        // displayUsers(usersBefore)

        // const affected = await updateUser(7, "virat Kohli", "1122334455", "batsman");
        // console.log("Rows Affected: ", affected);

        // console.log("---- After ----")
        // const usersAfter = await getAllUsers()
        // displayUsers(usersAfter)


        // -------------------------------------------------


        // console.log("---- Before Status Update ----")
        // const usersBefore = await getAllUsers()
        // displayUsers(usersBefore)

        // const affected = await updateUserStatus(7, "ACTIVE")
        // console.log("Rows Affected: ", affected)

        // console.log("---- After Status Update ----")
        // const usersAfter = await getAllUsers()
        // displayUsers(usersAfter)


        // -------------------------------------------------



        console.log("---- Before Delete ----")
        const usersBefore = await getAllUsers()
        displayUsers(usersBefore)

        const affected = await deleteUser(100)
        console.log("Rows Affected: ", affected)

        console.log("---- After Delete ----")
        const usersAfter = await getAllUsers()
        displayUsers(usersAfter)

    } catch (err) {
        console.log("ERROR: ", err)
    } finally {
        await db.end()
    }
}

main()