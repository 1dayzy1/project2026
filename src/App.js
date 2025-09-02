import './App.css';
import Info from './components/course-info/Info';
import Programm from './components/course-programm/Programm';
import Headerr from './components/header/Headerr';
import Intensiv from './components/Intensiv/Intensiv';


function App() {
  return (
    <div className="App">
      
    <Headerr/>
    <Intensiv/>
    <Info/>
    <Programm/>

    </div>
  );
}

export default App;
