import Config from 'react-native-config';

export type AppEnvironment = 'sit' | 'uat' | 'prod';

const required = (name: 'APP_ENV' | 'API_BASE_URL'): string => {
  const value = Config[name]?.trim();

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
};

const appEnv = required('APP_ENV');

if (!['sit', 'uat', 'prod'].includes(appEnv)) {
  throw new Error(`Unsupported APP_ENV: ${appEnv}`);
}

export const env = Object.freeze({
  appEnv: appEnv as AppEnvironment,
  apiBaseUrl: required('API_BASE_URL'),
  enableLogging: Config.ENABLE_LOGGING === 'true',
});
