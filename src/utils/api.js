import axios from 'axios';

const API_BASE_URL = 'https://api.example.com';

const apiRequest = async (endpoint, options = {}) => {
  const config = {
    baseURL: API_BASE_URL,
    ...options,
  };

  let attempts = 0;
  const maxAttempts = 3;

  while (attempts < maxAttempts) {
    try {
      const response = await axios(config);
      return response.data;
    } catch (error) {
      attempts++;
      if (attempts === maxAttempts) {
        throw error;
      }

      const delay = Math.pow(2, attempts - 1) * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  return null;
};

export default apiRequest;