import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
  // const tb = document.getElementById('Table1');
  // tableElements = tb.querySelectorAll("li").length;

let kursy = ["Programowanie w C#", "Angular dla początkujących", "Kurs Django"]

const tableElements = kursy.length
function handleSubmit(e) {
  const nameLog = e.get("name")
  const Log = e.get("kursNumber")
  const kursLog = kursy[Log-1]
  if (Log > 0 && Log <= tableElements) {
    console.log(nameLog) 
    console.log(kursLog)
  } else {
    alert("Nieprawidłowy numer kursu")
  }
}


function App() {

  return (
    <>
      <h2>Liczba kursów: {kursy.length}</h2>
      <ol id="Table1">
        {kursy.map((x) => {
              return ( <li>{x}</li> );
        }
      )
            }
      </ol>
      <form method="post" action={handleSubmit}>
        <label htmlFor="NameEntry">Imię i nazwisko:</label><br/>
        <input name="name" id="NameEntry"></input><br/>
        <label htmlFor="kursEntry">Numer kursu:</label><br/>
        <input name="kursNumber" id="kursEntry" type='number'></input><br/>
        <input className="btn btn-primary" type="submit" value="Zapisz do kursu"/>
      </form>
    </>
  )
}

export default App