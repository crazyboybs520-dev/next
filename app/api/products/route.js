let students = [
    {
        id: 1,
        name: "Student 1",
        email: "Email for Student 1",
        address: "Address for Student 1",
        age: 100,
    },
    {
        id: 2,
        name: "Student 2",
        email: "Email for Student 2",
        address: "Address for Student 2",
        age: 200,
    },
    {
        id: 3,
        name: "Student 3",
        email: "Email for Student 3",
        address: "Address for Student 3",
        age: 300,
    },
];

export async function GET(){

    return Response.json(students) ;
}


export async function POST(req){
    let data = await req.json() ;

    let newStudent = {id: students.length + 1, ...data} ;

    students.push(newStudent) ;

    return Response.json(newStudent, {status: 201}) ;
}

