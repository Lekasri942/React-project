import './App.css'
// import Footer from './Footer';
import Course from './Course/Course';

// import Navbar from './Navbar';
import html from './assets/html.jpg';
import css from './assets/css.jpg';
import js from './assets/js.jpg';
function App() {
  return (
   <>
      <Course name="Html " price="$199" image={html} rating={5} show={true} />
      <Course name="css" price="$122" image={css} show={true} rating={5}/>
      <Course name="js" price="$209" image={js} rating={4} show={true} />
    </>
  );
}
export default App