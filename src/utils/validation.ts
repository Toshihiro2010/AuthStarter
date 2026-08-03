const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateEmail = (email: string): string | undefined => {
  if (!email.trim()) {
    return 'กรุณากรอกอีเมล';
  }
  if (!EMAIL_PATTERN.test(email.trim())) {
    return 'รูปแบบอีเมลไม่ถูกต้อง';
  }
};

export const validatePassword = (password: string): string | undefined => {
  if (!password) {
    return 'กรุณากรอกรหัสผ่าน';
  }
  if (password.length < 8) {
    return 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร';
  }
};

export const validateName = (name: string): string | undefined => {
  if (!name.trim()) {
    return 'กรุณากรอกชื่อ';
  }
  if (name.trim().length < 2) {
    return 'ชื่อต้องมีอย่างน้อย 2 ตัวอักษร';
  }
};
