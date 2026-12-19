// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CryptoNFTProtocol title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CryptoNFTProtocol/i);
    expect(titleElement).toBeInTheDocument();
});
