import 'dotenv/config';

function get(role: 'ADMIN' | 'USER') {
  const username = process.env[`${role}_USERNAME`];
  const password = process.env[`${role}_PASSWORD`];
  if (!username || !password) {
    throw new Error(`Missing credentials for ${role}`);
  }
  return { username, password };
}

export const credentials = {
  get admin() { return get('ADMIN'); },
  get user() { return get('USER'); },
};