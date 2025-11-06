// Property.test.js
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Property from './Property';
import axios from 'axios';

jest.mock('axios');

test('filtra propiedades y muestra tarjetas', async () => {
  axios.get.mockResolvedValue({
    data: [
      { id: 1, name: 'Casa Bonita', address: 'Calle 123', price: 500000 },
      { id: 2, name: 'Apartamento Azul', address: 'Avenida 456', price: 300000 }
    ]
  });

  render(<Property />);

  fireEvent.change(screen.getByPlaceholderText(/nombre/i), {
    target: { value: 'Casa' }
  });

  fireEvent.click(screen.getByText(/buscar/i));

  const card = await waitFor(() => screen.getByText('Casa Bonita'));
  expect(card).toBeInTheDocument();
  expect(screen.getByText('Apartamento Azul')).toBeInTheDocument();

  console.log('✅ Prueba de búsqueda ejecutada correctamente');
});