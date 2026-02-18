import React from 'react';
import ReactDOM from 'react-dom/client';
import { Parent } from './Parent';

// function FirstComponent()  //component
// {
//   return <h1>Hi from first react component</h1>    
// }

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <FirstComponent/>
// );


//one component that returns multiple elements
// for displaying multiple element, we can use either <div> tag or react fragment<></>
// function View()
// {
//   return(
//     <div>
//       <h1>First element</h1>
//       <h1>Second element</h1>
//     </div>
//   )
// }

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <View/>
// );


// Creating parent component with child components
// function Counter()
// {
//   return <h1>counter : 0</h1>
// }

// function Button()
// {
//   return <button>+ 1</button>
// }

// function Parent()
// {
//   return (
//     <>
//     <Counter/>
//     <Button/>

//     </>
//   )
// }

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <Parent/>
// );

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
 <Parent/>
);

