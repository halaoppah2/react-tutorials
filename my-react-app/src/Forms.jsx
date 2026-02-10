import { useState } from 'react';

function MyForm(){
    //state variables for form inputs
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mytext, setMyText] = useState("");
    const [myCar, setMyCar] = useState("Volvo");
    
    //inline styling for form
    const formStyle = {
        display: "flex",
        flexDirection: "column",
        width: "300px",
        padding: "20px",
    }

    //event handlers for input changes
    function handleNameChange(e){
        setName(e.target.value);
    }

    function handleEmailChange(e){
        setEmail(e.target.value);
    }

    //event handler for form submission
    function handleSubmit(e){
        e.preventDefault();
        alert(`Form submitted! Name: ${name}, Email: ${email}`);
    }

    //event handler for textarea change
    function handleTextChange(e){
        setMyText(e.target.value);
    }

    //
    function handleCarChange(event){
        setMyCar(event.target.value);
    }

    return(
        <form onSubmit={handleSubmit} style={formStyle}>
            <label>Name:</label>
            <input type="text" value={name} onChange={handleNameChange} />
            <p>Current name: {name}</p>
            
            <label>Email:</label>
            <input type="email" value={email} onChange={handleEmailChange} />
            <p>Current email: {email}</p>
            <button type="submit">Submit</button><br />

            <label>
                Text Area:
                <textarea value={mytext} onChange={handleTextChange} />
            </label>
            <p>Current text: {mytext}</p>

            <label>
                Choose a car:
                <select value={myCar} onChange={handleCarChange}>
                    <option value="Volvo">Volvo</option>
                    <option value="Saab">Saab</option>
                    <option value="Mercedes">Mercedes</option>
                    <option value="Audi">Audi</option>
                </select>
            </label>
        </form>
    );
}

export default MyForm;