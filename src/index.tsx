import './polyfills.ts';

import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import * as serviceWorker from './serviceWorker';
import { configureStore } from './store';

import './third-party/JSONCrush';

import 'bootstrap/dist/css/bootstrap.min.css';
import './theme-tokens.css';
import './index.scss';

import App from './components/App';

const store = configureStore();

const container = document.getElementById('root');
if (!container) {
  throw new Error('Unable to find the root DOM element');
}

createRoot(container).render(
  <Provider store={store}>
    <App />
  </Provider>,
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.register();
