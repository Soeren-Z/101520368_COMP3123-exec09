import logo from './logo.svg';
import './App.css';
import Student from './Student';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <Student sid={101520368} snm="Harrison Pape" college="George Brown College" city="Toronto" />
      </header>
    </div>
  );
}

export default App;
