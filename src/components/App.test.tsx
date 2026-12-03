import { render, screen } from '@testing-library/react';
import React from 'react';
import { Provider } from 'react-redux';
import { configureStore } from '../store';
import { App } from './App';

function setup() {
  const store = configureStore();

  render(
    <Provider store={store}>
      <App tree="" />
    </Provider>,
  );
}

describe('components', () => {
  describe('App', () => {
    it('should render the app title in an h1', () => {
      setup();

      expect(
        screen.getByRole('heading', { name: 'Tree Maker' }),
      ).toBeInTheDocument();
    });
  });
});
