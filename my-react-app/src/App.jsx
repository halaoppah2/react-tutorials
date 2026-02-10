function App() {
  return (
    <>
      {/* my intro component */}
      <div className="App">
        <h1>Hi There!,</h1>
        <p>My name is Oppah, a level 400 IT student learning React</p>
      </div>
      
      {/* Listing, fruits component */}
      <div>
        <h2>Fruits List:</h2>
        <ul>
          <li>apple</li>
          <li>banana</li>
          <li>cherry</li>
        </ul>
      </div>

      {/*Table, product table */}
      <table border="1">
        <tr>
          <th>Product Name</th>
          <th>Price</th>
          <th>Quantity</th>
        </tr>

        <tr>
          <td>Apple</td>
          <td>20.00</td>
          <td>5</td>
        </tr>

        <tr>
          <td>Apple</td>
          <td>20.00</td>
          <td>5</td>
        </tr>

      </table>

    </>
  );
}

export default App;