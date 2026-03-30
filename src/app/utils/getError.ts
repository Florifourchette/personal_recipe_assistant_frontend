import errorMessages from '../assets/json/errorMessages.json';

export function getError(errorName: string): string {
  const error = errorMessages.find((error) => error.name === errorName);
  return error ? error.message : 'Unknown error';
}
