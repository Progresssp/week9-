//Basic types
let studentName: string = "Tunde";
let studentAgenp: number = 21;
let isEnolled: boolean = true; 

//frontend mentor is not a number
//let courseName: number = "frontend mentor";

let courseName: string = "frontend mentor";

//2 Type function
function addNumbers(a: number, b: number): number {
    return a + b;
}

function isAdult(age: number): boolean {
    return age >= 18;
}

function getArea(width: number, height: number): number {
    return width * height
}
interface student {
    id: number;
    name: string;
    age: number;
    course: string;
    isActive: boolean;
}

const student1: student = {
    id: 1,
    name: "Progress",
    age: 20,
    course: "frontend development",
    isActive: true, 
};

const student2: student = {
    id: 2,
    name: "Victor",
    age: 24,
    course: "backend development",
    isActive: false,
};

interface Instructor {
    name: string;
    cohort: number;
    subjects: string[];
  }
  
  function introduceInstructor(instructor: Instructor): string {
    return ${instructor.name} teaches Cohort ${instructor.cohort} and covers: ${instructor.subjects.join(", ")};
  }
  
  const instructor1: Instructor = {
    name: "Stanley",
    cohort: 8,
    subjects: ["HTML", "CSS", "JavaScript"],
  };
  
  console.log(introduceInstructor(instructor1));

  let names: string[] = ["Ada", "Bola", "Chidi"];

  let scores: number[] = [78, 90, 55, 88];

  function formatId(id: string | number): string {
    return String(id);
  }
  
  console.log(formatId(42));     // "42"
  console.log(formatId("abc"));  // "abc"

