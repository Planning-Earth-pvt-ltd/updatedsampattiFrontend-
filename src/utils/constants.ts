const IP ='http://localhost:4000';

export const USER_AUTH = `${IP}/api/v1/auth`;
export const USER_PROP = `${IP}/api/v1/progress`;

export const ENDPOINTS = {
  login: '/login-email',
  signup: '/signup-email',
  SEND_OTP: '/send_otp',
  VERIFY_OTP: '/verify_otp',
  UPDATE_PASSWORD: '/update_password',
  FILTERS: '/filter'

} as const;