import logo from './logo.svg';
import './App.css';
import Welcometojsx from './Components/Welcometojsx';
import Greeting from './Components/Greeting';
import WelcomeMessage from './Components/WelcomeMessage';
import Usercard from './Components/Usercard';
import Counter from './Components/Counter';
import Eventhandling from './Components/Eventhandling';
import Users from './Components/Users';

function App() {
  return (
    <div className="App">
     <Welcometojsx/>
     <Greeting name={"Himangini"}/>
     <WelcomeMessage/>
     <Usercard name = "Shreya" age = "40" location = "Mumbai"/>
     <Counter/>
     <Eventhandling/>
     <Users/>
    </div>
  );
}

export default App;
