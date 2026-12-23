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
    waitForConnections: true,
    dateStrings: true
})

async function getAllCourses() {
    try {
        const [rows] = await db.execute("SELECT * FROM courses")
        return rows
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}

// -------------------------------------------


async function getCourseById(courseId) {
    try {
        const sql = "SELECT * FROM courses WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows[0] || null
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}

// -------------------------------------------


async function getCoursesByStatus(status) {
    try {
        const sql = "SELECT * FROM courses WHERE status = ?"
        const [rows] = await db.execute(sql, [status])
        return rows
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}

// -------------------------------------------


async function createCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = "INSERT INTO courses (course_id, course_name, description, start_date, end_date, total_planned_hours) VALUES (?, ?, ?, ?, ?, ?)"
        const [result] = await db.execute(sql, [courseId, courseName, description, startDate, endDate, totalPlannedHours])
        return courseId
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}

// -------------------------------------------


async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = "UPDATE courses SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ? WHERE course_id = ?"
        const [result] = await db.execute(sql, [courseName, description, startDate, endDate, totalPlannedHours, courseId])
        return result.affectedRows
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}

// -------------------------------------------


async function updateCourseStatus(courseId, status) {
    try {
        const sql = "UPDATE courses SET status = ? WHERE course_id = ?"
        const [result] = await db.execute(sql, [status, courseId])
        return result.affectedRows
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}

async function deleteCourse(courseId) {
    try {
        const sql = "DELETE FROM courses WHERE course_id = ?"
        const [result] = await db.execute(sql, [courseId])
        return result.affectedRows
    } catch (err) {
        console.log("Error: ", err)
        throw err
    }
}

function displayCourses(courses) {
    for (const course of courses) {
        console.log(
            course.course_id,
            course.course_name,
            course.start_date,
            course.end_date,
            course.total_planned_hours,
            course.status
        );
    }
}




// =========== main ===================




async function main() {
    try {
        const courses = await getAllCourses();

        displayCourses(courses)


        // -------------------------------------------------


        // const course = await getCourseById(1);
        // console.log(
        //     course.course_id,
        //     course.course_name,
        //     course.start_date,
        //     course.end_date,
        //     course.total_planned_hours,
        //     course.status
        // );


        // -------------------------------------------------


        // const courses = await getCoursesByStatus("UPCOMING");
        // displayCourses(courses)


        // -------------------------------------------------


        // const newId = await createCourse(100, "Node.js Basics", "Backend development", "2027-01-05", "2027-03-05", 40);
        // console.log("Inserted Course ID: ", newId);
        // const courses = await getAllCourses();

        // displayCourses(courses)


        // -------------------------------------------------


        // console.log("---- Before Update ----")
        // const coursesBefore = await getAllCourses()
        // displayCourses(coursesBefore)

        // const affected = await updateCourse(100, "Node.js Advanced", "Express and MySQL", "2027-01-10", "2027-03-10", 50)
        // console.log("Rows Affected: ", affected)

        // console.log("---- After Update ----")
        // const coursesAfter = await getAllCourses()
        // displayCourses(coursesAfter)


        // -------------------------------------------------


        // console.log("---- Before Status Update ----")
        // const coursesBefore = await getAllCourses()
        // displayCourses(coursesBefore)

        // const affected = await updateCourseStatus(100, "ONGOING")
        // console.log("Rows Affected: ", affected)

        // console.log("---- After Status Update ----")
        // const coursesAfter = await getAllCourses()
        // displayCourses(coursesAfter)


        // -------------------------------------------------


        // console.log("---- Before Delete ----")
        // const coursesBefore = await getAllCourses()
        // displayCourses(coursesBefore)

        // const affected = await deleteCourse(100)
        // console.log("Rows Affected: ", affected)

        // console.log("---- After Delete ----")
        // const coursesAfter = await getAllCourses()
        // displayCourses(coursesAfter)

    } catch (err) {
        console.log("ERROR: ", err)
    } finally {
        await db.end()
    }
}

main()