import { createRoot } from 'react-dom/client'
import { useState } from 'react';
import Car from './Vehicle';
import MyForm from './Forms';
import MyFormCheckList from './Forms-Checklist';
import MyFormRadio from './Form-Radio';
import App from './App';

// A simple component to greet a user
export function Greeting({ name, age }) {
  return (
    <h2>Hello, {name}! You are {age} years old.</h2>
  );
}

// A simple component to display a list of fruits
const fruitsList = ['Apple', 'Banana', 'Cherry'];
const x = 5;

export function Fruits() {
  return (
    <>
      {/* listing example */}
      <ul>
        {fruitsList.map((fruit) => (
          <li key={fruit}>{fruit}</li>
        ))}
      </ul>

      {/* Conditional rendering example   */}
      <h2>{(x) < 10 ? "Banana" : "Apple"}</h2>
    </>
  );
}

//counter component
export function Counter() {
  //state variable
  const [count, setCount] = useState(0);

  //inline styling for button
  const mystyle = {
    color: "white",
    backgroundColor: "black",
    border: "none",
    padding: "10px 20px",
    fontSize: "14px",
    gap: "10px"
  }

  //inline styling for decrease button for decreasing count
  const decreaseStyle = {
    color: "white",
    backgroundColor: "red",
    border: "none",
    padding: "10px 20px",
    fontSize: "14px",
    marginLeft: "10px"
  }

  //inline styling for reset button for resetting count to zero
  const resetStyle = {
    color: "black",
    backgroundColor: "lightgrey",
    border: "none",
    padding: "10px 20px",
    fontSize: "14px"
  }

  return (
    <>
      <button style={mystyle} onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      {/* decrease button */}
      <button style={decreaseStyle} onClick={() => setCount(count - 1)}>
        Decrease
      </button>

      <p>You clicked {count}</p>

      {/* reset button */}
      <button style={resetStyle} onClick={() => setCount(0)}>
        Reset Count
      </button>
    </>
  );
}

//newPrice component
export function NewPrice() {
  let price = 10;
  let quantity = 5;
  let total = `Total: ${price * quantity}`;

  return (
    <p>{total}</p>
  );
}

//event handling example
export function Football(){
  const shoot = () => {
    alert("Great Shot!");
  }

  const footballStyle = {
    color: "white",
    backgroundColor: "teal",
    border: "none",
    padding: "10px 20px",
    fontSize: "14px",
    marginLeft: "10px",
    cursor: "pointer",
    borderRadius: "5px"
  }

  return (
    <button style={footballStyle} onClick={shoot}>Take the shot!</button>
  );
}

//conditional rendering example
export function MissedGoal(){
  return <h3>Missed Goal!</h3>
}

export function MadeGoal(){
  return <h3>Goal!</h3>
}

export function GoalStatus(props) {
  const isGoal = props.isGoal;

  return (
    <>
      {isGoal ? <MadeGoal /> : <MissedGoal />}
    </>
  );
}

createRoot(document.getElementById('root')).render(
  //put it in a fragment
  <>
    <App />
    <Greeting name="Oppah" age={25} />
    <Fruits />
    <Counter />
    <NewPrice />
    <Car name="Toyota" color="Red" quantity={5} />
    <Football />
    <GoalStatus isGoal={false} />
    <MyForm />
    <MyFormCheckList />
    <MyFormRadio />
  </>

)