// DetailProperty.test.js
import { render, screen, waitFor } from '@testing-library/react';
import DetailsProperty from './DetailsProperty';
import axios from 'axios';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

jest.mock('axios'); 

test('muestra detalles de propiedad seleccionada', async () => {
  axios.get.mockResolvedValue({
    data: { id: 1, name: 'Casa Bonita', address: 'Calle 123', price: 500000 }
  });

  render(
    <MemoryRouter initialEntries={['/property/1']}>
      <Routes>
        <Route path="/DetailsProperty/:id" element={<DetailsProperty />} />
      </Routes>
    </MemoryRouter>
  );

  const name = await waitFor(() => screen.getByText('Casa Bonita'));
  expect(name).toBeInTheDocument();
  expect(screen.getByText('Calle 123')).toBeInTheDocument();
  expect(screen.getByText(/500000/)).toBeInTheDocument();

  console.log('✅ Prueba de detalle ejecutada correctamente');
});