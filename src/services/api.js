import axios from "axios";

/**
 * services/api.js
 * ------------------------------------------------------------------
 * The ONLY place that talks to the FastAPI backend.
 *
 * STRICT JSON CONTRACT — field names must never change:
 *   {
 *     target_url: "",
 *     vuln_type: "",
 *     execution_payload: "",
 *     status: "",
 *     ai_analysis: ""
 *   }
 * ------------------------------------------------------------------
 */

const BASE_URL = "http://127.0.0.1:8000";
const SIMULATE_ENDPOINT = `${BASE_URL}/api/v1/simulate`;

/**
 * MOCK_MODE
 * ---------
 * true  -> runSimulation() resolves with locally generated mock data (no network call)
 * false -> runSimulation() POSTs to the real FastAPI backend
 *
 * Flip this single flag once your backend is running — nothing else needs to change.
 */
export const MOCK_MODE = true;

/** Per-vuln-type mock execution payload, so each scan type "feels" distinct in the demo. */
function buildMockPayload(targetUrl, vulnType) {
  const host = (() => {
    try {
      return new URL(targetUrl).host;
    } catch {
      return "target-host";
    }
  })();

  switch (vulnType) {
    case "SQL Injection":
      return {
        execution_payload: `POST ${targetUrl.replace(/\/$/, "")}/api/search HTTP/1.1
Host: ${host}
Content-Type: application/x-www-form-urlencoded

query=test' OR '1'='1' -- 
--- Validator result ---
Response: 200 OK
Rows returned: 4,812 (unfiltered table dump)
Finding: Unsanitized input reached the query layer directly.`,
        ai_analysis: `[AGENT INIT] Loading RAG context for SQL Injection (OWASP A03:2021)...
[AGENT] Target acquired: ${targetUrl}
[AGENT] Reasoning: Testing for classic tautology-based injection on the search endpoint.
[AGENT] Hypothesis: Input concatenated into query string without parameterization.
[AGENT] Cross-referencing 9 similar confirmed SQLi cases from vector store.
[AGENT] Confidence: 0.91 — response size and timing match unfiltered query execution.
[AGENT] Handing off crafted request to Go Validator for live execution...`,
      };
    case "Server-Side Request Forgery (SSRF)":
      return {
        execution_payload: `POST ${targetUrl.replace(/\/$/, "")}/api/fetch-preview HTTP/1.1
Host: ${host}
Content-Type: application/json

{ "url": "http://169.254.169.254/latest/meta-data/" }
--- Validator result ---
Response: 200 OK
Body: { "preview": "ami-id\\ninstance-id\\niam/..." }
Finding: Server followed an internal metadata-service URL supplied by the client.`,
        ai_analysis: `[AGENT INIT] Loading RAG context for SSRF (OWASP A10:2021)...
[AGENT] Target acquired: ${targetUrl}
[AGENT] Reasoning: Checking whether the URL-fetch feature validates destination hosts.
[AGENT] Hypothesis: No allow-list on outbound requests; cloud metadata endpoint reachable.
[AGENT] Cross-referencing 6 similar confirmed SSRF cases from vector store.
[AGENT] Confidence: 0.94 — metadata response returned directly to the client.
[AGENT] Handing off crafted request to Go Validator for live execution...`,
      };
    case "Broken Access Control":
    default:
      return {
        execution_payload: `GET ${targetUrl.replace(/\/$/, "")}/api/user/1042/invoice HTTP/1.1
Host: ${host}
Authorization: Bearer <low-privilege-session-token>
--- Validator result ---
Response: 200 OK
Body: { "invoice_id": 1042, "owner_id": 77, "requesting_user_id": 231 }
Finding: Resource owned by user 77 was returned to user 231 without an ownership check.`,
        ai_analysis: `[AGENT INIT] Loading RAG context for Broken Access Control (OWASP A01:2021)...
[AGENT] Target acquired: ${targetUrl}
[AGENT] Reasoning: Checking for horizontal privilege escalation via predictable object references.
[AGENT] Hypothesis: Endpoint trusts client-supplied identifiers without server-side ownership checks.
[AGENT] Cross-referencing 12 similar confirmed BAC cases from vector store.
[AGENT] Confidence: 0.87 — pattern strongly resembles prior confirmed findings.
[AGENT] Handing off crafted request to Go Validator for live execution...`,
      };
  }
}

/**
 * runSimulation({ target_url, vuln_type })
 * -----------------------------------------
 * Sends (or simulates) a scan request. Always resolves/rejects with the
 * exact contract shape — components never need to know which mode is active.
 */
export async function runSimulation({ target_url, vuln_type }) {
  if (MOCK_MODE) {
    await new Promise((resolve) => setTimeout(resolve, 1500)); // simulate network + AI latency
    const { execution_payload, ai_analysis } = buildMockPayload(target_url, vuln_type);
    const isSuccess = Math.random() > 0.25;

    return {
      target_url,
      vuln_type,
      execution_payload,
      status: isSuccess ? "success" : "failed",
      ai_analysis,
    };
  }

  // --- Real backend call ---
  const response = await axios.post(
    SIMULATE_ENDPOINT,
    { target_url, vuln_type },
    { headers: { "Content-Type": "application/json" }, timeout: 30000 }
  );

  return response.data; // must already match the strict contract
}
