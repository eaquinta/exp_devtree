import bcrypt from 'bcrypt';

export const hashPassword = async (password: string) => {
  const salt = await bcrypt.genSalt(11);
  return await bcrypt.hash(password, salt);
}

export const checkPassword = async (password: string, userPassword: string) => {
  return await bcrypt.compare(password, userPassword);
}