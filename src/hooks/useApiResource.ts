import { useCallback, useEffect, useState, type DependencyList } from 'react';

interface ResourceState<Data> {
  data: Data | null;
  error: Error | null;
  loading: boolean;
}

type DataUpdate<Data> = Data | null | ((previous: Data | null) => Data | null);

export function useApiResource<Data>(
  fetcher: (signal: AbortSignal) => Promise<Data>,
  dependencies: DependencyList,
) {
  const [state, setState] = useState<ResourceState<Data>>({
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
    (update: DataUpdate<Data>) =>
      setState((previous) => ({
        ...previous,
        data:
          typeof update === 'function'
            ? (update as (previous: Data | null) => Data | null)(previous.data)
            : update,
      })),
    [],
  );

  return { ...state, reload, setData };
}
