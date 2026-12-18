const students = [{
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true
    },

];


// Display all student records.
for (let i = 0; i < students.length; i++) {
    console.log(i + 1 + "-")
    console.log(students[i].id)
    console.log(students[i].name)
    console.log(students[i].email)
    console.log(students[i].marks)
    console.log(students[i].city)
    console.log(students[i].isActive)
}

//  Display only the name, email and course of each student using the map() method
// const result = students.map(st => ({ name: st.name, email: st.email, course: st.course }))
// console.log(result)


// Display all students enrolled in the MERN Stack course using the filter() method.
// const result = students.filter(st => st.course === "MERN Stack")
// console.log(result)


// Display all students who have scored more than 75 marks using the filter() method.
// const result = students.filter(st => st.marks > 75)
// console.log(result)


// Find the student whose ID is 3 using the find() method.
// const result = students.find((st) => st.id === 3)
// console.log(result)


// Sort students by their marks in descending order using the sort() method
// students.sort((st1, st2) => st2.marks - st1.marks)
// for (let i = 0; i < students.length; i++) {
//     console.log(i + 1 + "-")
//     console.log(students[i].id)
//     console.log(students[i].name)
//     console.log(students[i].email)
//     console.log(students[i].marks)
//     console.log(students[i].city)
//     console.log(students[i].isActive)
// }

// Display the names of all students in uppercase using the map() method.
// (students.map((st) => console.log(st.name.toUpperCase())))