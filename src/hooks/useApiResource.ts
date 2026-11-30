import { useCallback, useEffect, useState, type DependencyList } from 'react';

interface ResourceState<T> {
  data: T | null;
  error: Error | null;
  loading: boolean;
}

type DataUpdate<T> = T | null | ((previous: T | null) => T | null);

export function useApiResource<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
  dependencies: DependencyList,
) {
  const [state, setState] = useState<ResourceState<T>>({
    data: null,
    error: null,
    loading: true,
  });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState((previous) => ({ ...previous, loading: true, error: null }));

    fetcher(controller.signal)
      .then((data) => setState({ data, error: null, loading: false }))
      .catch((error: Error) => {
        if (error.name !== 'AbortError') setState({ data: null, error, loading: false });
      });

    return () => controller.abort();
  }, [...dependencies, version]);

  const reload = useCallback(() => setVersion((current) => current + 1), []);
  const setData = useCallback(
    (update: DataUpdate<T>) =>
      setState((previous) => ({
        ...previous,
        data:
          typeof update === 'function'
            ? (update as (previous: T | null) => T | null)(previous.data)
            : update,
      })),
    [],
  );

  return { ...state, reload, setData };
}
