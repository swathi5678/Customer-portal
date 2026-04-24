export const badRequest = (message) => {
  const error = new Error(message);
  error.status = 400;
  return error;
};

export const unauthorized = (message = 'Unauthorized') => {
  const error = new Error(message);
  error.status = 401;
  return error;
};
