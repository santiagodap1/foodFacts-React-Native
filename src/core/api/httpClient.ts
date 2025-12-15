import axios, { AxiosError } from 'axios';
import { environment } from '../config/environment';
import { AppError } from '../errors/AppError';

export const httpClient = axios.create({
  baseURL: environment.apiBaseUrl,
  timeout: 20000,
  headers: {
    Accept: 'application/json',
    'User-Agent': 'OpenFoodFactsRN/1.0',
  },
});

export const mapAxiosError = (error: unknown): AppError => {
  if (axios.isAxiosError(error)) {
    const status = (error as AxiosError).response?.status;
    if (status === 404) {
      return new AppError('Resource not found', 'NOT_FOUND', status);
    }
    if (error.code === 'ECONNABORTED') {
      return new AppError('Network request timed out', 'NETWORK', status);
    }
    return new AppError(
      error.message || 'Network request failed',
      'NETWORK',
      status,
    );
  }

  return new AppError('Unexpected error', 'UNKNOWN');
};
