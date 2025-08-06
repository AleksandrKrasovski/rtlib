import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

/* for React 18 */
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

/* for React 17 */
ReactDOM.render(<App />, document.getElementById('root'));

// Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
