---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66f432e2f187bb7386fad155ced722e5b295c8c929aeb2cdc76ae6d540b34908
title: MCP for Agentforce Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_mcp_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_mcp_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ac98146baf59b5b14c7d29f0e6210f2744cca0de21790ecb1c73848ce4da94d
description: Solve common issues with Agentforce solutions that integrate with MCP for Agentforce.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# MCP for Agentforce Troubleshooting

Solve common issues with Agentforce solutions that integrate with MCP for Agentforce.

## My agent can't find an MCP server.

No response from a Salesforce-registered MCP server.

1. Check the network connection.
2. Verify that the MCP server is up and running correctly.
3. Check your MCP server registration settings. Has something changed on the server side, such as its URL? Is the tool still available on the MCP server? Update registration settings as needed. See [Edit MCP Server Details](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_edit.htm&release=264.0.0&type=5 "You can edit a server’s description. If your server uses OAuth 2.0, you can edit the identity provider URL, scope, client ID, and client secret. The server name, server URL, and authentication method aren’t editable.").
4. For Salesforce-hosted MCP servers, see also [Server Connection Failures](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/connection-issues.html).

Resolve any issues and try connecting to the server again.

## My agent can't access an MCP server tool (authentication error).

Authentication errors can result from incorrect or expired credentials, or other server-side changes. See [Supported MCP Server Authentication Methods](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_authentication.htm&release=264.0.0&type=5 "Use available authentication methods to register and connect to your MCP server.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note An MCP server registration with it's **Connection Status** is **Active** Active means that the registration settings exist. It does not guarantee that a tool call will succeed.

Check your authentication settings for the Salesforce-registered MCP server.

- Do you need to renew your credentials?
- Has something else changed on the server side? For example, does the server now require authentication credentials when it previously didn't?
- If an agent configured with a per-user registration shows **Connection Status** as **Active**, lists all tools, then fails at tool call with: `credential_access_denied`:
    - Check the agent type. Per-user authentication is supported for Agentforce Employee agents but not Agentforce Service agents.
    - Determine whether the user's account is assigned the correct permission set.
    - Determine whether the user has External Credential Principal Access. It's possible that the user hasn't authorized authentication under **Settings** > **External Credentials**.

Update your authentication settings accordingly. See [Edit MCP Server Details](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_edit.htm&release=264.0.0&type=5 "You can edit a server’s description. If your server uses OAuth 2.0, you can edit the identity provider URL, scope, client ID, and client secret. The server name, server URL, and authentication method aren’t editable.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note For Salesforce-hosted MCP servers, see [Authentication Issues](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/authentication-issues.html).

## My agent is getting an out-of-sync error.

Server-side changes in Salesforce-registered MCP servers can cause your current registration and allowlist settings to be out of sync. For example, updates to a server tool (such as a changed description, differences in input or output schema, or even the tool's removal) can adversely affect agents that depend on that tool. MCP for Agentforce identifies such issues, flags a registered MCP server or server tool as Out of Sync, and notifies an admin. See [Resolve Out-of-Sync MCP Server Issues](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_update.htm&release=264.0.0&type=5 "MCP server providers own their servers and can change server and tool settings at any time. Server-side changes make your current registration settings out of sync, which can adversely affect agents that rely on MCP server tools. Agentforce identifies the issue, flags a registered MCP server or tool as Out of Sync, and notifies an admin. Resolve the issue by following the applicable steps.").

## My agent is getting an MCP time out error.

MCP-related timeouts errors occur when:

- a Salesforce-registered MCP server tool is unavailable or takes longer than 60 seconds to respond
- multiple servers are called and collectively take longer than 120 seconds to respond (timeout for the Atlas reasoning engine)

Start by determining whether high latency is due to MCP-related operations. Use debugging tools described in "Troubleshooting Resources" (such as the Plan Tracer in Agentforce Studio and trace logs) to isolate where timeouts occur in your Agentforce solution.

1. If you've confirmed that MCP operations are causing timeout errors:
    1. Check the network connection.
    2. Verify that the MCP server is up and running correctly.
    3. For Salesforce-hosted MCP servers, use administrative tools to troubleshoot delays caused by MCP-related operations. (Visibility into third-party MCP servers is limited.)
2. Resolve any issues, test and deploy your fixes, and continue monitoring for timeouts.

## My agent gets intermittent MCP connection failures

An agent can intermittently fail to reach a remote Model Context Protocol (MCP) server even though the server is available and a later attempt succeeds. Use these steps to gather details and work with your provider to fix the cause.

LLM Gateway reuses network connections when it communicates with remote MCP servers to avoid the overhead of opening a new connection for every request. However, an MCP server, or an intermediary component between LLM Gateway and the server (such as a firewall, load balancer, CDN, or API gateway), can close the connection without informing LLM Gateway.

Symptoms include:

- An agent reports an MCP connection failure or a generic internal error.
- A request fails after a period of inactivity, while nearby requests succeed.
- The agent can't initialize its MCP interaction, so the intended business tool never starts.
- Salesforce Support identifies an underlying HTTP 503 error with a disconnect or reset message, such as `upstream connect error or disconnect/reset before headers. reset reason: connection termination`.
- Your server's application logs contain no matching request, although a failure appears on the Salesforce side.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note These symptoms are diagnostic clues, not proof. Authentication problems, permissions, expired MCP sessions, and application failures need separate investigation. Identify the responsible component, because the symptom alone doesn't show that your server or network is at fault.

1. Record the details of the failure.
    
    - GMT timestamp
    - Salesforce org and environment
    - Agent and tool names
    - Request or trace IDs, if available
    - Exact error message
    - Whether the failure followed a period of inactivity
2. Decide whether repeating the operation is safe.
    
    Looking up information differs from creating a record, sending an email, or charging a payment. If a write operation succeeded before the response was lost, verify the outcome before you repeat the operation. Repeating an entire agent turn can also repeat other actions.
3. Contact your MCP server provider or network team.
    
    Ask them to review connection closure, idle timeouts, maximum connection lifetimes, and graceful draining at each proxy and server in the network path. For a managed MCP service, the service provider owns these settings. Don't assume that you can configure the LLM Gateway connection pool. Coordinate Salesforce-managed settings through Salesforce Support.
    
    For HTTP/1.1, a component that plans to close a connection after its response sends the `Connection: close` header and completes the response before closing. The header applies to one hop only, so each proxy handles its own connections. Don't send the header for HTTP/2, which prohibits connection-specific headers. Use the graceful draining that the protocol provides instead.
4. Ask the MCP developer to review tool annotations.
    
    Annotations are server metadata, not a Salesforce connection setting. They describe whether a tool reads data, changes data, and is safe to repeat. Ask the developer to review these annotations on every tool that the server returns:
    
    - `readOnlyHint`: Set to `true` only for tools that don't modify their environment.
    - `idempotentHint`: Set to `true` only when repeating a call with the same arguments has no additional effect.
    
    Use JSON booleans, not strings such as `"true"`. Never mark a tool idempotent only to reduce visible errors. Annotations don't manage connections, prevent duplicate operations, or guarantee automatic retries. Keep the tool metadata registered in Salesforce in sync with the server's definitions, because a mismatch can prevent the tool from running.
5. If the failures continue, contact Salesforce Support.
    
    Share the details that you recorded. Ask whether the failing stage was initialization, tool discovery, or tool execution, and which recovery behavior your deployed path supports.

Connection closures are signaled correctly, timeouts are coordinated, and tool annotations accurately describe each tool. These changes reduce failures, but they don't guarantee that every request succeeds.

Consider these options, based on your situation.

Options for addressing intermittent connection failures   
| Option | When It Helps | Limitations |
| --- | --- | --- |
| Correct closure signaling and graceful draining | A server or proxy retires connections abruptly or without appropriate signaling. | Must be implemented at the responsible connection-owning component. Can't prevent every network interruption. |
| Coordinate idle timeouts and connection lifetimes | The failure follows inactivity or connection rotation. | Requires information from both sides. Don't guess a universal timeout value. |
| Accurate annotations and supported safe retries | A transient failure affects an operation that is genuinely safe to repeat. | Annotations don't activate or guarantee retries by themselves. Confirm platform support and deployment. |
| Add reliable duplicate-operation protection | A business operation needs to be safely repeatable. | Requires development and testing before you declare the tool idempotent. |
| Retry a verified safe operation manually | Temporary recovery is needed for a read or a confirmed unexecuted action. | A workaround, not a connection fix. Don't blindly repeat a write or an entire agent turn. Correct connection handling and accurate annotations reduce failures, but neither guarantees that every request succeeds. |
| Temporarily avoid HTTP/1.1 connection reuse at the suspected hop | The provider or network team needs to isolate the suspected mechanism. | Not a Salesforce admin toggle. Disabling origin-side reuse can leave gateway-facing pools unchanged. Adds connection and TLS overhead. Use a controlled, scoped test. |

Other considerations:

- Keep connection reuse, but manage retirement correctly.
- Use `Connection: close` for planned HTTP/1.1 response-time closure, protocol-appropriate draining for HTTP/2, coordinated timeouts, and truthful MCP annotations.
- Treat retry safety as a business contract, not a networking shortcut.

## I want to troubleshoot MCP connection issues by using Agentforce session trace data

Use data in the Agentforce Session Tracing Data Model (STDM) in Data 360 to find out whether an agent called an MCP tool, what error came back, and what was slow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

- Make sure that STDM is turned on in your org. See [Set Up Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_setup.htm&release=264.0.0&type=5 "Turn on Agentforce Session Tracing to collect and store, in Data 360, detailed data about agent sessions. By default, Agentforce Session Tracing is off. For orgs with only one dataspace, it’s turned on by default.").
- Before you begin, record the session ID of the affected conversation, the approximate time of the failed tool call, and your time zone. An interaction ID identifies one turn within a session and isn't interchangeable with the session ID.
- MCP diagnostics are available only when they're deployed for your org's Agentforce reasoning service. They aren't recorded for every reasoning engine configuration, for standalone tool discovery, or for sessions that ran before the diagnostics were deployed. Missing records don't mean that no MCP activity occurred.

1. Reproduce the problem by chatting with the agent, for example in Agentforce Builder. Records can take about 10 minutes to appear in Data 360. New diagnostics don't backfill earlier activity, so test again after any change.
2. Open the Query Editor in Data 360. On the **Einstein Audit, Analytics, and Monitoring Setup** page, click **Data Cloud Home**, then click **More** and select **Query Editor**. Select the data space that contains your agent's tracing data. See [Create Queries in Query Editor](https://help.salesforce.com/s/articleView?id=data.c360_a_query_editor_create_queries.htm&type=5&language=en_US) and [Query Data in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_query_data_in_dc.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note These queries run in the Query Editor, not the standard SOQL query editor.
3. Find the MCP events for the session. Replace `<SESSION_ID>` with your session ID and run the query. Results are in time order, so you can read the exchange as a timeline.
    
    ```sql
    SELECT
      s.ssot__StartTimestamp__c AS started_at,
      s.ssot__AiAgentInteractionId__c AS interaction_id,
      s.ssot__Name__c AS event_name,
      s.ssot__AiAgentInteractionStepType__c AS step_type,
      s.ssot__AttributeText__c AS attributes_json
    FROM ssot__AiAgentInteractionStep__dlm s
    JOIN ssot__AiAgentInteraction__dlm i
    ON s.ssot__AiAgentInteractionId__c = i.ssot__Id__c
    WHERE i.ssot__AiAgentSessionId__c = '<SESSION_ID>'
    AND s.ssot__Name__c LIKE 'MCP %'
    ORDER BY s.ssot__StartTimestamp__c ASC
    LIMIT 1000;
    ```
    
    The `attributes_json` column is a JSON string that contains the method, outcome, named-credential name, and other fields specific to that event. This query finds events whose names start with `MCP`. Older tool action steps can use the action or tool name instead, so the query doesn't return every possible MCP-related record. If the result reaches 1,000 rows, the system can truncate the result. Therefore, narrow by interaction ID or reproduction time before you conclude that records are missing.
4. (Optional) If you know the interaction ID, query that turn directly. Replace `<INTERACTION_ID>` and run the query.
    
    ```sql
    SELECT
      ssot__StartTimestamp__c,
      ssot__Name__c,
      ssot__AiAgentInteractionStepType__c,
      ssot__AttributeText__c
    FROM ssot__AiAgentInteractionStep__dlm
    WHERE ssot__AiAgentInteractionId__c = '<INTERACTION_ID>'
    AND ssot__Name__c LIKE 'MCP %'
    ORDER BY ssot__StartTimestamp__c ASC
    LIMIT 1000;
    ```
5. Run this query to see each exchange's method, status, outcome, server name, latency, and error code. To limit it to your session, add the session join and predicate from step 3. To limit it to one turn, add `AND s.ssot__AiAgentInteractionId__c = '<INTERACTION_ID>'` before `ORDER BY`.
    
    ```sql
    SELECT
      s.ssot__StartTimestamp__c AS started_at,
      s.ssot__AiAgentInteractionId__c AS interaction_id,
    TRIM(BOTH '"' FROM REGEXP_REPLACE(
    REGEXP_SUBSTR(s.ssot__AttributeText__c,
    '"method"[[:space:]]*:[[:space:]]*"[^"]*"'),
    '^"method"[[:space:]]*:[[:space:]]*', ''
    )) AS method,
    TRIM(BOTH '"' FROM REGEXP_REPLACE(
    REGEXP_SUBSTR(s.ssot__AttributeText__c,
    '"status"[[:space:]]*:[[:space:]]*"[^"]*"'),
    '^"status"[[:space:]]*:[[:space:]]*', ''
    )) AS status,
    TRIM(BOTH '"' FROM REGEXP_REPLACE(
    REGEXP_SUBSTR(s.ssot__AttributeText__c,
    '"outcome"[[:space:]]*:[[:space:]]*"[^"]*"'),
    '^"outcome"[[:space:]]*:[[:space:]]*', ''
    )) AS outcome,
    TRIM(BOTH '"' FROM REGEXP_REPLACE(
    REGEXP_SUBSTR(s.ssot__AttributeText__c,
    '"mcpServerName"[[:space:]]*:[[:space:]]*"[^"]*"'),
    '^"mcpServerName"[[:space:]]*:[[:space:]]*', ''
    )) AS server_name,
    TRY_CAST(REGEXP_REPLACE(
    REGEXP_SUBSTR(s.ssot__AttributeText__c,
    '"mcpServerLatencyMs"[[:space:]]*:[[:space:]]*[0-9.]+'),
    '^"mcpServerLatencyMs"[[:space:]]*:[[:space:]]*', ''
    ) AS DOUBLE PRECISION) AS latency_ms,
    TRY_CAST(REGEXP_REPLACE(
    REGEXP_SUBSTR(s.ssot__AttributeText__c,
    '"rpc_error_code"[[:space:]]*:[[:space:]]*-?[0-9]+'),
    '^"rpc_error_code"[[:space:]]*:[[:space:]]*', ''
    ) AS INTEGER) AS rpc_error_code
    FROM ssot__AiAgentInteractionStep__dlm s
    WHERE s.ssot__Name__c = 'MCP RPC Exchange'
    ORDER BY s.ssot__StartTimestamp__c DESC
    LIMIT 100;
    ```
    
    Missing fields and JSON `null` error codes appear as SQL `NULL`. This query is a convenience for flat fields. It's not a general JSON parser. For unusual server names or nested objects, such as `configuration`, `features`, and `diagnostic`, read the raw JSON in `attributes_json` or use a JSON parser. This query returns the latest 100 MCP RPC exchanges for the whole data space, including other users and sessions. If the session query in step 3 returns nothing, run this query without the session filter to find out whether any RPC records exist, then narrow to your session or interaction.
6. (Optional) To show only failed or incomplete exchanges, add this predicate to the query in step 5, before `ORDER BY`. The filter includes incomplete captures, not only tool failures, so check `outcome` before you decide what happened.
    
    ```sql
    AND REGEXP_LIKE(s.ssot__AttributeText__c,
    "status"[[:space:]]*:[[:space:]]*"(failure|incomplete|orphan|dropped)"'  s)
    ```
7. Interpret the `outcome` value for each exchange.
    
     
    | Outcome | What It Means and What to Do |
    | --- | --- |
    | `rpc_success` | The server returned a matching, successful JSON-RPC response. Check the action result separately, because a successful response doesn't guarantee that the tool did what you wanted. |
    | `rpc_error` | The server returned a JSON-RPC protocol error, and HTTP can still be 200. Record the error code, method, time, and interaction ID. For the meaning of protocol errors, see [Error Handling](https://modelcontextprotocol.io/specification/2025-11-25/server/tools#error-handling) in the MCP specification. |
    | `tool_error` | The `tools/call` request succeeded at the protocol level, but the tool returned `isError: true`. Because this is a tool execution error, contact the tool owner. See [Error Handling](https://modelcontextprotocol.io/specification/2025-11-25/server/tools#error-handling) in the MCP specification. |
    | `no_response` | No matching response arrived before the session ended. Check server availability and timeouts. Absence alone doesn't identify the cause. See [Timeouts](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle#timeouts) in the MCP specification. |
    | `cancelled` | A cancellation was observed. Check whether a user, a timeout, or an interrupted turn canceled the call. See [Cancellation](https://modelcontextprotocol.io/specification/2025-11-25/basic/utilities/cancellation) in the MCP specification. |
    | `send_interrupted` | An interruption occurred when sending the request. Delivery and effects are uncertain. Don't repeat a non-idempotent action until you verify its effects on the remote system. |
    | `notification` | A one-way notification with no response expected. This is often normal, including `notifications/initialized`. See [Initialization](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle#initialization) in the MCP specification. |
    | `session_error`, `duplicate_id`, `orphan_response` | The session failed while a request was pending, a new request displaced a pending one with the same ID, or a response didn't match a captured request. Collect the details in step 11 and contact Salesforce Support. |
    | `capture_budget_exceeded` | Diagnostic capture was truncated. Check `dropped_count`, which counts rejected capture observations, not failed requests. |
    
    In `attributes_json`: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:25%">
                <col style="width:75%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27462e894">Field</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27462e897">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d27462e894 "><code>method</code></td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27462e897 ">The MCP protocol method, such as <code>initialize</code>,
                    <code>tools/list</code>, or <code>tools/call</code>.
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d27462e894 "><code>mcpServerName</code></td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27462e897 ">The named-credential name, not the endpoint URL.</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d27462e894 "><code>protocol_status</code></td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27462e897 ">Separates protocol failures from tool-level failures.</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d27462e894 "><code>origin</code></td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27462e897 ">
                    <p>Either <code>client</code> or <code>server</code>. </p>
                    <ul>
                      <li>For <code>origin: client</code> with an incoming error response,
                        investigate the remote MCP server.</li>

                      <li>For <code>origin: server</code> with an outgoing error response, the
                        agent is responding to a server-initiated request. Don't assume that
                        the remote server caused the error. </li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>A tool attempt can show `status: success` and an RPC record with `outcome: tool_error`, because the attempt status means only that the call returned.
8. If the problem is slow performance, compare the `latency_ms` column (from `mcpServerLatencyMs` in `attributes_json`) across individual exchanges. It’s the observed duration of the exchange, not server-only processing time. Overlapping exchanges can't be added together. Compare each exchange with the action and interaction timeline.
9. (Optional) To check the client configuration, such as the configured read timeout, run this query. Don't change those settings without guidance from Salesforce Support. Older builds can omit `configuration`, and its absence doesn't mean that a setting is `false`.
    
    ```sql
    SELECT
      s.ssot__StartTimestamp__c,
      s.ssot__Name__c,
      s.ssot__AttributeText__c
    FROM ssot__AiAgentInteractionStep__dlm s
    JOIN ssot__AiAgentInteraction__dlm i
    ON s.ssot__AiAgentInteractionId__c = i.ssot__Id__c
    WHERE i.ssot__AiAgentSessionId__c = '<SESSION_ID>'
    AND s.ssot__Name__c IN ('MCP Executor Context', 'MCP Client Context')
    ORDER BY s.ssot__StartTimestamp__c ASC
    LIMIT 100;
    ```
10. If steps 3 through 5 return no MCP records, list every step in the session, with no name or type filter.
    
    ```sql
    SELECT
      s.ssot__Name__c,
      s.ssot__AiAgentInteractionStepType__c,
    COUNT(*) AS row_count
    FROM ssot__AiAgentInteractionStep__dlm s
    JOIN ssot__AiAgentInteraction__dlm i
    ON s.ssot__AiAgentInteractionId__c = i.ssot__Id__c
    WHERE i.ssot__AiAgentSessionId__c = '<SESSION_ID>'
    GROUP BY s.ssot__Name__c, s.ssot__AiAgentInteractionStepType__c
    ORDER BY row_count DESC;
    ```
    
     
    | Result | What to Check |
    | --- | --- |
    | No steps of any kind | Check that you have the correct org, data space, and session ID, that session tracing is on, that you have query permission, and that enough time has passed for ingestion. |
    | Ordinary steps but no MCP step names | It's possible that the session didn't use the MCP execution path, or that MCP diagnostics isn't deployed in your org. Contact Salesforce Support. |
    | RPC rows exist across the data space but not for this session | Check the session and interaction IDs, the reproduction time, and whether the session ran the relevant tool. |
    | MCP context records but no RPC exchanges | It's possible that the call failed early. Contact Salesforce Support. |
    | Incomplete records or dropped summaries | Capture is bounded and publication is best-effort, so the audit isn't exhaustive. Contact Salesforce Support. |
11. If you can't resolve the problem, collect these details for Salesforce Support:
    
    - Org ID, Data 360 data space, and affected agent and tool name
    - Session ID and interaction ID
    - Exact reproduction time and time zone
    - The query you used, and the relevant rows scoped to the affected interaction
    - RPC method, outcome, latency, and numeric error code
    - Whether the tool operation had effects on the remote system before it was interrupted

Some versions of the Query Editor don't offer CSV export. Don't assume that you can use a download button that doesn't exist. To export results, you can run the query through the Data 360 Query Connect API. See [Query Data 360 Data using Query API](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-queryservices-overview.html).

The MCP diagnostic steps deliberately omit request and response payloads, raw RPC IDs, remote error messages, tokens, headers, and endpoint URLs. Other STDM rows, such as older action steps, can contain input and output data. Therefore, review any export before you share it, and never attach credentials, access tokens, or full environment dumps.

## My agent is having other MCP-related issues.

1. Ensure that your Agentforce solution complies with [Requirements for MCP for Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_requirements.htm&release=264.0.0&type=5 "Review the requirements to make sure you’re ready to register and use MCP servers in Agentforce.").
2. Review [Considerations for MCP for Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_considerations.htm&release=264.0.0&type=5 "Carefully review the current considerations and limitations for MCP for Agentforce.") to determine whether applicable changes are required for your Agentforce solution.
3. Contact Salesforce Support through your organization’s support channels.

## Troubleshooting Resources

Agentforce provides tools and features that help you identify patterns, investigate root causes, and take corrective action.

- In Agent Builder, use the Plan Tracer in the Conversation Preview Panel to isolate network traffic errors between the client and the MCP server. Inspect the detailed, step-by-step decisions and actions your agent takes during a conversation or workflow test. Focus on MCP-related operations.
- Use [enhanced event logs](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_enhanced_event_logs.htm&release=264.0.0&type=5 "Event logs capture the events and user messages in an agent session to help you test and troubleshoot your agent. In supported agent types, enable enhanced event logs to store conversation data and view all session activity in one place. When enhanced event logs aren't enabled, events associated with agent and user messages (such as Message sent: and User response:) are logged, but the messages themselves aren't included in the event.") to provide granular details about agent conversations.
- Use [Analyze Agent KPIs, Sessions, and Intents](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics.htm&release=264.0.0&type=5 "Analyze KPIs and sessions with Agent Analytics and Sessions & Intents.") to monitor agent performance and detect error trends. Investigate patterns and root causes at the session level (see [Review Sessions and Intents](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_use.htm&release=264.0.0&type=5 "Use the Sessions & Intents page to filter sessions, review quality scores, and find the interactions to improve.")).
- In [Agent Health Monitoring](https://help.salesforce.com/s/articleView?id=ai.agent_monitor_health.htm&release=264.0.0&type=5 "Agent Health Monitoring detects and notifies you of silent agent failures—like spiking error rates or high latency—in near-real time across your AI agents. Rapidly respond to agent performance issues to mitigate customer impact."), set alert thresholds to trigger notifications when agent performance breaches threshold levels.
- For Salesforce-hosted MCP servers, diagnose and remedy issues by using the administrative tools that accompany the MCP server.
- To learn more about the protocol, see the [Model Context Protocol specification](https://modelcontextprotocol.io/specification/2026-07-28).