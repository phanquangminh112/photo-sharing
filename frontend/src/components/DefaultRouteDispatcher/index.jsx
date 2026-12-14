import useApiResultOrLogin from "../../hooks/useApiResultOrLogin";
import { API_BASE } from "../../lib/api";

export default function DefaultRouteDispatcher() {
  useApiResultOrLogin(`${API_BASE}/admin/whoami`);

  return <></>;
}
