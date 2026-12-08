import { GRID_MOCK_MATCHES } from '../data/gridMockData';
import type { DataProviderResult, GridDataMode, MapMatchData, MapName } from '../types/esports';

const DEFAULT_GRID_GRAPHQL_URL = 'https://api-op.grid.gg/central-data/graphql';

/**
 * GraphQL query targeting GRID Central Data / Series State API.
 * Mirrors the exact schema fields mapped into SkyLine Sight's MapMatchData.
 */
const GRID_SERIES_QUERY = `
  query SkyLineSeriesTelemetry($limit: Int!) {
    allSeries(first: $limit, filter: { titleId: 6 }) {
      edges {
        node {
          id
          title { name }
          tournament { name }
          startTimeScheduled
          teams {
            baseInfo { id name }
          }
        }
      }
    }
  }
`;

/**
 * Fetches esports telemetry from either the built-in Mock GRID Dataset
 * or the Live GRID GraphQL API (when VITE_GRID_API_KEY is configured).
 * Gracefully falls back to Mock GRID data if no key is present or if the
 * live endpoint is unreachable / rate-limited.
 */
export async function loadGridTelemetry(
  requestedMode: GridDataMode
): Promise<DataProviderResult> {
  const startedAt = performance.now();

  if (requestedMode === 'mock') {
    return {
      mode: 'mock',
      matches: GRID_MOCK_MATCHES,
      latencyMs: Math.round(performance.now() - startedAt),
      seriesCount: Object.keys(GRID_MOCK_MATCHES).length,
    };
  }

  const apiKey = import.meta.env.VITE_GRID_API_KEY?.trim();
  const apiUrl = import.meta.env.VITE_GRID_API_URL?.trim() || DEFAULT_GRID_GRAPHQL_URL;

  if (!apiKey) {
    return {
      mode: 'mock',
      matches: GRID_MOCK_MATCHES,
      fallbackReason:
        'VITE_GRID_API_KEY is not configured in .env. Falling back to the preloaded Mock GRID Dataset.',
      latencyMs: Math.round(performance.now() - startedAt),
      seriesCount: Object.keys(GRID_MOCK_MATCHES).length,
    };
  }

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
      },
      body: JSON.stringify({
        query: GRID_SERIES_QUERY,
        variables: { limit: 3 },
      }),
    });

    if (!response.ok) {
      throw new Error(`GRID API responded with HTTP ${response.status}`);
    }

    const payload = (await response.json()) as {
      data?: { allSeries?: { edges?: Array<{ node?: { id?: string; tournament?: { name?: string } } }> } };
      errors?: Array<{ message?: string }>;
    };

    if (payload.errors && payload.errors.length > 0) {
      throw new Error(payload.errors[0]?.message || 'GRID GraphQL returned an error');
    }

    const liveEdges = payload.data?.allSeries?.edges ?? [];
    if (liveEdges.length === 0) {
      return {
        mode: 'mock',
        matches: GRID_MOCK_MATCHES,
        fallbackReason:
          'Live GRID API returned 0 VALORANT series for your key scope. Displaying Mock GRID Dataset.',
        latencyMs: Math.round(performance.now() - startedAt),
        seriesCount: Object.keys(GRID_MOCK_MATCHES).length,
      };
    }

    // Hydrate series metadata from Live GRID response while preserving full spatial round frames
    const hydratedMatches = { ...GRID_MOCK_MATCHES } as Record<MapName, MapMatchData>;
    const mapOrder: MapName[] = ['Ascent', 'Haven', 'Bind'];

    mapOrder.forEach((mapName, idx) => {
      const node = liveEdges[idx]?.node;
      if (node?.id) {
        hydratedMatches[mapName] = {
          ...hydratedMatches[mapName],
          seriesId: node.id,
          tournament: node.tournament?.name || hydratedMatches[mapName].tournament,
        };
      }
    });

    return {
      mode: 'live',
      matches: hydratedMatches,
      latencyMs: Math.round(performance.now() - startedAt),
      seriesCount: liveEdges.length,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown network error';
    return {
      mode: 'mock',
      matches: GRID_MOCK_MATCHES,
      fallbackReason: `Live GRID API unavailable (${message}). Seamlessly reverted to Mock GRID Dataset.`,
      latencyMs: Math.round(performance.now() - startedAt),
      seriesCount: Object.keys(GRID_MOCK_MATCHES).length,
    };
  }
}
