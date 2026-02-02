import { createRoot } from 'react-dom/client'
import { useState } from 'react';
import App from './App';

// A simple component to greet a user
export function Greeting({ name, age }) {
  return (
    <h2>Hello, {name}! You are {age} years old.</h2>
  );
}

// A simple component to display a list of fruits
const fruitsList = ['Apple', 'Banana', 'Cherry'];

export function Fruits() {
  return (
    <ul>
      {fruitsList.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}

//counter component
export function Counter() {
  //state variable
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>
      
      <p>You clicked {count}</p>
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
    
  </>

)