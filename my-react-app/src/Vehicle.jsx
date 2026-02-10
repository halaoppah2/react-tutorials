//understanding props in react component
function Car(props) {
  return (
    <h2>Hi, I am a {props.color} {props.name}! Quantity: {props.quantity}</h2>
  );
}

export default Car;