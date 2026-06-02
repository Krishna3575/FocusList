import "./App.css";
import TodoApp from "./Components/Todo/TodoApp";

//  import {xyz} from .... will import a component named xyz from the file. The file should be exporting that component.
//  import xyz from .... will import the default exported component from the file and we can name it anything we want. Each file can have atmost one default export but can have multiple named exports.

function App() {
  return (
    <div className="App">
      <TodoApp />
    </div>
  );
}

// function PlayingWithProps(properties){
//   console.log(properties)
//   console.log(properties.property1)
//   console.log(properties.property2)
//   console.log(properties.property3)
//   return(
//     <div>Properties</div>
//   );
// }

// function PlayingWithProps( {property1, property2, property3} ){
//   console.log(property1)
//   console.log(property2)
//   console.log(property3)
//   return(
//     <div>Properties</div>
//   );
// }

export default App;
