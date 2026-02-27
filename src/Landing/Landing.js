import "./Landing.css";
import Navbar from '../Navbar/Navbar';

function Landing( {name,age,course}){
    return(
        <> <h1> DISPLAYING THE LANDING PAGE</h1>
        <p>
            <Navbar/>
        {name}
        {age}
        {course}
        </p>
       
        </>
       
    );
}
export default Landing;