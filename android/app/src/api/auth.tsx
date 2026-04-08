import api from './client';

const validUsers = [
  { username: 'admin', password: '1234' },
  { username: 'user', password: 'password' },
];

export const loginUser = async (username: string, password: string) => {
  // fake validation
  const userExists = validUsers.find(
    u => u.username === username && u.password === password
  );

  if (userExists === undefined) {
    throw new Error('Invalid credentials');
  }

  return {
    token: 'fake-jwt-token-123456',
    user: {
      id: 1,
      username,
      name: username,
    },
  };
};