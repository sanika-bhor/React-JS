import './App.css'
import Button from './components/Button'
import ParentComponent from './components/ParentComponent'

const saveData=()=>{
  alert("Data Saved!");
}

const deleteData=()=>{
  alert("data deleted");
}
function App() {
  return (
    <>
     <ParentComponent/>

     <Button label="Save" onClick={saveData}/>
     <Button label="Delete" onClick={deleteData}/>
    </>
  )
}

export default App
