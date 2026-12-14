import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function useApiResultOrLogin(url, redirect = true, seq = 0) {
  const navigate = useNavigate();
  const [result, setResult] = useState();

  useEffect(() => {
    const abortController = new AbortController();

    (async () => {
      try {
        const model = await fetch(url, { signal: abortController.signal });
        if (model.status === 401 && redirect) {
          navigate("/login");
        }
        const modelJson = await model.json();
        if (!abortController.signal.aborted) {
          setResult(modelJson);
        }
      } catch (error) {
        if (!abortController.signal.aborted) {
          setResult({ error: error.toString() });
        }
      }
    })();

    return () => {
      abortController.abort();
    };
    //eslint-disable-next-line
  }, [url, seq, redirect]);

  return result;
}
