
// const element = React.createElement('h1',{id:'title'},"Hello Coder Army");

// const element2 = React.createElement('div',null, 
//     React.createElement('h1',null,"Hello"), 
//     React.createElement('h2',null,"hi"));



// JSX: javascript XML: Look like HTML (Babel)
// JSX --> React.createELement() --> React Element(JS Object) --> Real DOM(HTML ELEMENT)
//     babel                    React                        RectDOM


// <h1 id="title">Hello Coder Army</h1> --> React.createElement('h1',{id:'title'},"Hello Coder Army") --> {type:"h1", props:{id:"title", children:"Hello Coder Army"}} --> <h1 id="title">Hello Coder Army</h1>
// const element = React.createElement('h1',{id:'title'},"Hello Coder Army");

// const element = <h1 id="title" className="first">Hello Coder Army</h1>;
// console.log(element);

// const element2 = (<div>
//     <h1>Hello</h1>
//     <h2>hi</h2>
// </div>);


// React.createElement('div',null,
//     React.createElement ('h1',null, "Hello coder army"),
//     React.createElement ('h2',null, "Hello coder army")
// )


// React Element

// const element3 = (<div>
//     <h1>Hello Coder Army</h1>
//     <h2>kaise ho</h2>
// </div>
// );



// React Component



// function App(name){
//     return <h1>Hello Coder Army {20+10}</h1>
// }

// const a = App("Rohit");

// text/element: Javascript ka expression aap iske andar likh sakte hain
// Number, string, true false, null, undefined, array, object

// Number, string, array
// true false null undefined (render honge lekin kuch display nahi hoga)
// Object: Error

// const age= 10;
// const isLoggedIn = true;
// const element= <h1>Hello Coder {isLoggedIn?<h2>Logged In</h2>:<h2>Kindly sign in</h2>}</h1>

// React.createElement("ul",null,[React.createElement("ul",null,<li>HTML</li>)
// ,React.createElement("ul",null,<li>CSS</li>)])

// const courses = ["HTML","CSS","Javascript","React"];
//  // [<li>HTML</li>,<li>CSS</li>,<li>JavaScript</li>,<li>React</li>]
// const element = (
// <ul>
//     {courses .map(course=><li>{course}</li>)}
// </ul>

// )

// const ab = {backgroundColor:"orange", color:"white"}
// const element = <h1 id="title" className="first" style={{backgroundColor:"orange", color:"white"}}>Hello Coder Army</h1>


// function App(props){
//     return <h1>Hello coder army {props.name} {props.age}</h1>
// }

// {
//     name:"Ritesh",
//     age:20
// }

// React.createElement("h1")

// const element = <App name="Ritesh" age={20}></App>


function Header(name){
    <h1> {name}Welcome to Election commission Website.</h1>
}

// const props = {
//     name:"Rohit"
// }

// const {name} = props;

function Main({user}){

    return (
        <>
        <h2>Hi {user.name}</h2>
        <h3>{user.age>18? "Your are eligible for vote": "Your are not eligible for vote"}</h3>
        <p>Your city is {user.city}</p>
        </>
        
    )
}

function Footer(){

    return (
        <h3>Thansk for visiting our website</h3>
    )
}



// function Card(){

// }



function App(){
    return (
        <>
        <Header name = "Ritesh"></Header>
        <Main user={{name:"Ritesh",age:20,city:"Nalanda"}}></Main>
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);

// App()
// <App/>