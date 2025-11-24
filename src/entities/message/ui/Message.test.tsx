import { render, screen } from '@testing-library/react';
import { Message } from './Message';

describe('Message Component', () => {
  const mockMessage = {
    id: '1',
    chatId: '1',
    text: 'Hello World',
    timestamp: new Date(),
    senderId: '2',
    senderName: 'Alice',
  };

  test('should render message text', () => {
    render(<Message message={mockMessage} isOwn={false} />);
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });

  test('should display sender name when not own message', () => {
    render(<Message message={mockMessage} isOwn={false} />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
  });
});
