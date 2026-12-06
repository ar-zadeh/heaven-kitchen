import { render, screen } from '@testing-library/react';
import App from './App';
import GameStateProvider from './GameStateProvider';

test('renders the welcome page', () => {
  render(
    <GameStateProvider>
      <App />
    </GameStateProvider>
  );
  expect(screen.getByText(/welcome to restaurant simulator/i)).toBeInTheDocument();
});
