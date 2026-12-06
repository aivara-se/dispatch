import type { Flow } from "#lib/types.js";
import { get } from "#lib/server/record.js";

export async function load() {
  const { flows } = await get<{ flows: { name: string; jobs: number }[] }>(
    "/v1/flows",
  );
  const full: Flow[] = await Promise.all(
    flows.map(async (flow) => {
      const { jobs } = await get<{ jobs: Flow["jobs"] }>(
        `/v1/flows/${encodeURIComponent(flow.name)}/jobs`,
      );
      return { name: flow.name, jobs };
    }),
  );
  return { flows: full };
}
