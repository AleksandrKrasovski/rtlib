import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import { useEffect } from 'react';

function App() {
  
  const [data, setData] = useState(null);
  const [toggle, setToggle] = useState(false);
  const [value, setValue] = useState('');

  useEffect(() => {
    setTimeout(() => {
      setData({})
    }, 1000);
  })

  const onClick = () => setToggle(prev => !prev);

  const handleChange = (e) => {
    setValue(e.target.value);
  }

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>

        {/* the course's adding */}
        <p>Hello</p>

        {toggle === true && <div data-testid="toggle-elem">toggle</div>}
        <button data-testid="toggle-btn" onClick={onClick}>click me</button>

        <input 
          type="text" 
          value={value} 
          onChange={handleChange} 
          placeholder='input value...'
        ></input>
        <h1 data-testid="value-elem">{value}</h1>

        {data !== null && <div>DATA</div>}

      </header>
    </div>
  );
}

export default App;
