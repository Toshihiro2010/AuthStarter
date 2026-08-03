import type {LoginInput, RegisterInput, User} from '../types/auth';

type StoredUser = User & {password: string};

const demoUser: StoredUser = {
  id: 'demo-user',
  name: 'Demo User',
  email: 'demo@example.com',
  password: 'password123',
};

const users: StoredUser[] = [demoUser];

const wait = (milliseconds = 500) =>
  new Promise<void>(resolve => setTimeout(resolve, milliseconds));

const withoutPassword = ({password: _password, ...user}: StoredUser): User => user;

export const authService = {
  async login(input: LoginInput): Promise<User> {
    await wait();
    const user = users.find(
      item => item.email.toLowerCase() === input.email.trim().toLowerCase(),
    );

    if (!user || user.password !== input.password) {
      throw new Error('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
    }

    return withoutPassword(user);
  },

  async register(input: RegisterInput): Promise<User> {
    await wait();
    const normalizedEmail = input.email.trim().toLowerCase();

    if (users.some(item => item.email.toLowerCase() === normalizedEmail)) {
      throw new Error('อีเมลนี้ถูกใช้งานแล้ว');
    }

    const user: StoredUser = {
      id: `user-${Date.now()}`,
      name: input.name.trim(),
      email: normalizedEmail,
      password: input.password,
    };
    users.push(user);
    return withoutPassword(user);
  },

  async logout(): Promise<void> {
    await wait(150);
  },
};
