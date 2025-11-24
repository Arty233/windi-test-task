import { getMessages } from './mock';

describe('Message Mock', () => {
  test('should generate 5000 messages', () => {
    const messages = getMessages('1');
    expect(messages).toHaveLength(5000);
  });

  test('should generate messages with correct chatId', () => {
    const messages = getMessages('2');
    expect(messages[0].chatId).toBe('2');
  });
});
