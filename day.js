import './App.css'
import Navbar from './Home/Home';
import Landing from './Landing/Landing';
let student = [
{ name: "Naidu", age: 24, course: "MERN" },
{ name: "Kiran", age: 25, course: "MERN" },
{ name: "Balu", age: 23, course: "MERN" }
];
function App() {
return (
<>
<Navbar students={student} />
</>
);
}
export default App;
import { useState } from "react";
function Navbar({ students })
return (
<>
<h2>Home Component</h2>
<ul>
{students.map((stu, index) => (
<li key={index}>
Name: {stu.name},
Age: {stu.age},
Course: {stu.course}
</li>
))}
</ul>