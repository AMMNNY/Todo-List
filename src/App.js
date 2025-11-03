import './App.css';
import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid';
import Todo from "./Todo"
import MyContext from "./context/context"
import MySnake from "./mySnake"
function App() {
  const information = [{
      title: "",
      complete: false,
      dis: "",
      id:uuidv4()
  }]
  const [todos,setTodos]=useState(information)
  return (
    <MyContext.Provider value={{todos,setTodos}}>
      <div className="App">
        <Todo />
      </div>
      </MyContext.Provider>
  );
}

export default App;
