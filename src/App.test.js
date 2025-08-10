import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event'
import App from './App';

test('1 renders Learn React link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});

test('2 renders Hello paragraph', () => {
  render(<App />);
  const helloParagraph = screen.getByText(/hello/i);
  expect(helloParagraph).toBeInTheDocument();
});

test('3 .query... method of Query', () => {
  render(<App />);
  const helloFriend = screen.queryByText(/hello frind/i);
  expect(helloFriend).toBeNull();
})

test('4 .getByPlaceholderText(/input value/i)', () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/input value/i);
  expect(input).toBeInTheDocument();
  expect(input).toMatchSnapshot();
});

test('5 .getByRole(\'button\')', () => {
  render(<App />);
  const btn = screen.getByRole('button');
  expect(btn).toBeInTheDocument();
  expect(btn).toMatchSnapshot();
});

test('6 async useEffect',
  async () => {
    render(<App />);
    const data = await screen.findByText(/data/i);
    expect(data).toBeInTheDocument();
    expect(data).toMatchSnapshot();
});

test('7 fireEvent.click(btn)', 
  async () => {
    render(<App />);
    const btn = screen.getByTestId('toggle-btn');
    const toggleDiv = screen.queryByTestId('toggle-elem');
    expect(toggleDiv).toBeNull();
    fireEvent.click(btn);
    const toggleDivAfterClick = await screen.findByTestId('toggle-elem');
    expect(toggleDivAfterClick).toBeInTheDocument();
    fireEvent.click(btn);
    expect(toggleDiv).toBeNull();
  }
);

test('8 fireEvent.click(btn) & if()', () => {
  render(<App />);
  const btn = screen.getByTestId('toggle-btn');
  const toggleDiv = screen.queryByTestId('toggle-elem');
  fireEvent.click(btn);
  if (toggleDiv) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(toggleDiv).toBeInTheDocument();
  } else {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(toggleDiv).toBeNull();
  };
});

test('9 userEvent.type', () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/input value.../i);
  const valueElem = screen.queryByTestId('value-elem');
  expect(valueElem).toContainHTML('')
  userEvent.type(input, '123');
  expect(valueElem).toContainHTML('123')
});
