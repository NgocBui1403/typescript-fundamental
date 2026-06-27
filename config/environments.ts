import dotenv from 'dotenv';
import path from 'path';

// Read the NODE_ENV variable passed via command line (default to dev)
const environment = process.env.NODE_ENV || 'dev';

dotenv.config({
  path: path.resolve(__dirname, `../.env.${environment}`),
});

export const Config = {
  baseUrl: process.env.BASE_URL || 'https://opencart.ngoc.ez4.dev/',
  apiUrl: process.env.API_URL || 'https://opencart.ngoc.ez4.dev/',
  adminUser: process.env.ADMIN_USER || 'admin',
  adminPass: process.env.ADMIN_PASS || 'password',
};
