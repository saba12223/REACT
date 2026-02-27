import logo from './logo.svg';
import './App.css';
import Landing from './Landing/Landing';
let student={
  name:"john joe",
  age:22,
  course:"react"
}

function App(){
  return (
    <div className="App">
      hi faziya
      <Landing name={student.name}age={student.age} course={student.course}/>

    </div>
  );
}
export default App;
