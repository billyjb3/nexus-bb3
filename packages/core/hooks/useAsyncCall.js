import { useState } from 'react';

export const useAsyncCall = (callFn) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const call = (...args) => {
    setIsLoading(true);
    callFn(...args)
      .then((res) => setData(res))
      .catch((err) => setError(err))
      .finally(() => setIsLoading(false));
  };

  return {
    isLoading,
    error,
    data,
    call,
  };
};
