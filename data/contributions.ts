export type Contribution = {
  project: string;
  summary: string;
  url: string;
  number: number;
  status: "merged" | "open";
};

/** Selected public pull requests, verified against GitHub on 2026-12-17. */
export const contributions: Contribution[] = [
  {
    project: "Harbor CLI",
    summary: "Skip replication task lookups when --no-tasks is set.",
    url: "https://github.com/goharbor/harbor-cli/pull/1220",
    number: 1220,
    status: "merged",
  },
  {
    project: "CircuitVerse",
    summary: "Preserve multiplier precision in the circuit simulator.",
    url: "https://github.com/CircuitVerse/cv-frontend-vue/pull/1566",
    number: 1566,
    status: "merged",
  },
  {
    project: "Kubescape",
    summary: "Preserve source selectors during image registry fallback.",
    url: "https://github.com/kubescape/kubescape/pull/4600",
    number: 4600,
    status: "merged",
  },
  {
    project: "Plone / Volto",
    summary: "Fix stale actions and navigation after logout.",
    url: "https://github.com/plone/volto/pull/8486",
    number: 8486,
    status: "merged",
  },
  {
    project: "Requestly",
    summary: "Enable tab indentation in the GraphQL editor.",
    url: "https://github.com/requestly/requestly/pull/3640",
    number: 3640,
    status: "merged",
  },
  {
    project: "Kmesh",
    summary: "Stop the idle DNS resolver during shutdown.",
    url: "https://github.com/kmesh-net/kmesh/pull/2039",
    number: 2039,
    status: "open",
  },
];
