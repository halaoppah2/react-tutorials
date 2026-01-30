import { createRoot } from 'react-dom/client'

const myelement = (

  <>
    <table border='1'>
      <tr>
        <th>Firstname</th>
        <th>Lastname</th>
      </tr>

      <tr>
        <td>John</td>
        <td>Doe</td>
      </tr>

    </table>

    <p>My name is Enoch Oppah, a level 400 student studying Information Technology at the University of Cape Coast. </p>

  </>
);

createRoot(document.getElementById('root')).render(

  myelement


)
