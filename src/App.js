import logo from './logo.svg';
import './App.css';
import { Part } from './components/Part';

function App() {
  return (
    <div className="App">
      <Part img="character/accessories/earrings/1.png" action={ (e) => console.log("hello")
      } />
    </div>
  );
}

export default App;
