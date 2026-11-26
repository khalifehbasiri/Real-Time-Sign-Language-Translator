import { act } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

jest.mock('./components/HandTracking', () => () => <div>Camera preview</div>);

test('the alphabet guide opens only when requested and changes letters', () => {
  const container = document.createElement('div');
  const root = createRoot(container);
  const button = (label) => [...container.querySelectorAll('button')]
    .find((element) => element.textContent.includes(label));

  act(() => root.render(<App />));
  act(() => button('Start translating').click());
  expect(container.querySelector('#alphabet-guide')).toBeNull();

  act(() => button('View alphabet guide').click());
  expect(container.querySelector('#alphabet-guide')).not.toBeNull();

  act(() => container.querySelector('button[aria-label="Show sign for Z"]').click());
  expect(container.querySelector('.alphabet-guide-preview img').getAttribute('src'))
    .toBe('/asl-guide/z.svg');

  act(() => button('Hide alphabet guide').click());
  expect(container.querySelector('#alphabet-guide')).toBeNull();
  act(() => root.unmount());
});
