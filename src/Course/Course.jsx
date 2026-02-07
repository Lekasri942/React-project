// import HTML from '../assets/html.jpg';
// const Course1="HTML"


function Course(props){
    if(props.show == true)

    return(
        <div className="card" >
            
       <img src={props.image} alt="" />
       
        <h3>{props.name}</h3>
        <p>{props.price}</p>
        <span>{props.rating}</span>
        </div>

        


    );
}
// Course.defaultprops = {
//     name: "Code IO Course",
//     price : "1 Like + 1Sub",
//     image : HTML,
//     rating : 5
    
// }
export default Course