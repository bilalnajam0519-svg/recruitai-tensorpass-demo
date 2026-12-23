
import React from 'react';
import ReactDOM from 'react-dom/client';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import App from './App.jsx';
import './index.css';

const client = new AiConnect();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AiConnectProvider client={client}>
      <App />
    </AiConnectProvider>
  </React.StrictMode>
);
