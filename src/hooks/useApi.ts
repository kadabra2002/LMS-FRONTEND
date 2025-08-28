import { useState, useEffect } from 'react';
import { handleApiError } from '../lib/utils';

interface UseApiOptions {
  immediate?: boolean;
}

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export const useApi = <T>(
  apiCall: () => Promise<any>,
  options: UseApiOptions = { immediate: true }
) => {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null
  });

  const execute = async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      const response = await apiCall();
      setState({
        data: response.data,
        loading: false,
        error: null
      });
      return response.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      setState({
        data: null,
        loading: false,
        error: errorMessage
      });
      throw error;
    }
  };

  useEffect(() => {
    if (options.immediate) {
      execute();
    }
  }, []);

  return {
    ...state,
    execute,
    refetch: execute
  };
};