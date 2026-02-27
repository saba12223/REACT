interface Student {
  name: string;
  marks: number;
}

interface StudentList {
  students: Student[];
}

const studentList: StudentList = {
  students: [
    { name: "John", marks: 85 },
    { name: "Alice", marks: 90 },
    { name: "Bob", marks: 78 }
  ]
};

studentList.students.forEach((student) => {
  console.log(`Name: ${student.name}, Marks: ${student.marks}`);
});

type PointType = {
  x: number;
  y: number;
};

interface PointInterface {
  x: number;
  y: number;
}

function printPoint(point: PointType | PointInterface): void {
  console.log(`x: ${point.x}, y: ${point.y}`);
}

printPoint({ x: 10, y: 20 });
printPoint({ x: 5, y: 15 });

// Difference:
// Interface is used for object structures and can be extended.
// Type is more flexible and can handle unions and primitives.
