---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e68cf9ecae8296a8d097f08fa57918ac25a5e08d8d54de2314070949fe292184
title: A2A Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/a2a-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/a2a-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 690b3484e6b1a47465f374712d649c33b4516a654f5a1be336adb41e3a79650d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# A2A Connector Release Notes

Anypoint Connector for Agent2Agent (A2A) (A2A Connector) facilitates inter-agent communication for Large Language Model (LLM) agents and other applications by implementing the A2A protocol. This enables agents to interact and delegate specialized tasks to other agents.

Guide: [A2A Connector User Guide](https://docs.mulesoft.com/a2a-connector/latest/)

## [](#2-0-1)2.0.1

**November 2, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.8 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A protocol</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.0</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>brotli4j</code> library is upgraded to version 1.24.0 to address the CVE-2026-111497 vulnerability. The library is declared directly so packaged apps inherit the CVE fix.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24717508</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-0)2.0.0

**August 3, 2026**

### [](#whats-new)What’s New

A2A Connector 2.0 uplifts the connector from A2A protocol 0.3.0 to A2A protocol 1.0.0. This is a breaking change: wire method names, transport configuration, client and listener elements, and the error palette all change. Review the changes and update your apps before upgrading. For more information about how to upgrade, see [Upgrading and Migrating A2A Connector to Version 2.x](https://docs.mulesoft.com/a2a-connector/latest/a2a-connector-upgrade-migrate).

#### [](#protocol-and-transports)Protocol and Transports

- A2A Connector now uses A2A protocol 1.0.0 instead of 0.3.0. Wire JSON-RPC method names change from slash-form to PascalCase. For example, `message/send` becomes `SendMessage`, `message/stream` becomes `SendStreamingMessage`, `tasks/get` becomes `GetTask`, `tasks/cancel` becomes `CancelTask`, and `tasks/resubscribe` becomes `SubscribeToTask`. Clients written against 0.3.0 must update their method strings.
- An A2A Server can expose the same agent over both the JSON-RPC and the new HTTP+JSON transport bindings on a single connection (gRPC is out of scope for this release).
- You can now send a non-blocking `SendMessage` request by setting `returnImmediately` to `true` in the request configuration. The A2A Server acknowledges the request with the initial `Task` and continues processing asynchronously, and the **A2A Server - On Async Request Listener** source authors that initial response.
- At most one active `SendMessage` request (blocking, non-blocking, or streaming) can run against a given `taskId` at a time. A duplicate concurrent submission is rejected with `A2A:INVALID_REQUEST` ("Another SendMessage is already in flight for taskId {id}; retry once it completes."), which preserves the ordering of a task’s message history under concurrency.
- Tasks in a terminal state (`TASK_STATE_COMPLETED`, `TASK_STATE_FAILED`, `TASK_STATE_CANCELED`, or `TASK_STATE_REJECTED`) are immutable. A `SendMessage` or `SendStreamingMessage` request against a terminal task is rejected with `A2A:UNSUPPORTED_OPERATION` ("Task has reached terminal state.").
- Task states now use the `TASK_STATE_*` constants (for example, `TASK_STATE_WORKING`, `TASK_STATE_COMPLETED`) instead of the lowercase 0.3.0 states.
- Streaming events use the A2A `StreamResponse` envelope shape with a single root key (`task`, `statusUpdate`, or `artifactUpdate`). There is no explicit `final` boolean. Finality is derived from `TaskStatus.state`.

#### [](#server-configuration)Server Configuration

- New required `<a2a:interfaces>` block on `<a2a:connection>`. One or more `<a2a:interface>` entries select the **Protocol** (`JSONRPC` or `HTTP_JSON`) and the **Path** segment appended to **Agent Path**. This is what enables multi-transport agents on a single connection.
- **Agent Path** on `<a2a:connection>` is now the base HTTP path for both the agent card (served at `{agentPath}/.well-known/agent-card.json`) and every configured interface (`{agentPath}{interface.path}`), rather than a single fixed agent endpoint.
- Startup validates a bijection between the configured `<a2a:interface>` entries and `agentCard.supportedInterfaces`. Mismatched `(protocol, path)` pairs fail initialization instead of surfacing as runtime 404s.
- Multi-tenant support: A single connection can serve multiple tenants at the same `{agentPath}{interface.path}` surface. Each request’s tenant (the `params.tenant` field on the request body, or `?tenant=` on GET/DELETE) is validated against `agentCard.supportedInterfaces[].tenant` and surfaced to flows as `attributes.tenant`.

#### [](#client-configuration)Client Configuration

- The **Client Connection** provider is replaced by two transport-specific connection providers, **Jsonrpc Client Connection** and **Http Json Client Connection**, chosen via the **Connection** dropdown in Studio. The transport must match one of the entries in the target `agentCard.supportedInterfaces`.
- The **Server Url** connection parameter is renamed to **Agent Url**, the base URL of the target A2A agent that the connector discovers via `{agentUrl}/.well-known/agent-card.json`.
- Every outbound request now sends `A2A-Version: 1.0` as a default header unless you override it via `<a2a:default-headers>`. If overridden, the value is validated to be a `1.x` version. Agent-card discovery (both connect-time and the **A2A Client - Get Card** operation) is exempt from this header.

#### [](#sources)Sources

- The **A2A Server - Task Listener** source is now a unified listener. The same flow serves blocking `SendMessage`, non-blocking `SendMessage` (`returnImmediately=true`), and `SendStreamingMessage` over both JSON-RPC and HTTP+JSON, with no DSL change to distinguish the modes. The standalone **A2A Server - On Task Stream Listener** source is removed.
- The new **A2A Server - On Async Request Listener** source lets the flow customize the initial `Task` response emitted for streaming and non-blocking `SendMessage` requests. The flow receives the incoming `MessageSendParams` as payload and must return a `Task` (or raise an error to reject the request, or return a terminal or interrupted-state `Task` to short-circuit and skip the **A2A Server - Task Listener** flow entirely).
- The **A2A Server - Authorization Listener** source is replaced by the **A2A Server - Task Authorizer Listener** source, which uses a per-operation authorization contract and exposes the current operation name on `attributes.operationName`.
- The **A2A Server - On Push Notification Set Listener** source output payload is now the resolved `TaskPushNotificationConfig` JSON rather than the raw request params.
- SSE streams now close on terminal states (`TASK_STATE_COMPLETED`, `TASK_STATE_FAILED`, `TASK_STATE_CANCELED`, `TASK_STATE_REJECTED`) and on the interrupted state `TASK_STATE_INPUT_REQUIRED`. `TASK_STATE_AUTH_REQUIRED` does not close the stream.

#### [](#operations)Operations

- The new **A2A Client - List Tasks** operation is a client operation that returns the tasks from the target A2A server as a list (`Array of Any`) with a configurable streaming strategy, consumable from `<foreach>`.
- The new **A2A Server - Get Tasks** operation is a server-side batch read of stored tasks by ID. The flow supplies a **Task IDs** list and an optional **History Length** per task.
- The new **A2A Server - Get Tasks By Context** operation is a server-side read of every stored task that belongs to a **Context Id**, returned oldest first. The flow supplies a **Context Id** and an optional **History Length** per task.
- The new **A2A Server - Set Task Metadata** operation is a full-replace (no merge) of the persisted ``Task’s `metadata`` field. Pass `{}` to clear. It’s rejected for tasks in a terminal state.
- The **Task Resubscribe** operation is renamed to **A2A Client - Subscribe To Task**.
- The **A2A Client - Set Push Notification Config** operation is renamed to **A2A Client - Create Push Notification Config** (`<a2a:create-push-notification-config>`).
- The extended agent card is now fetched via a new **Use Extended Card** boolean parameter on the existing **A2A Client - Get Card** operation (defaults to `false`). No separate operation was added.
- The **A2A Client - List Push Notification Configs** operation now returns its results as a list (`Array of Any`) with a configurable streaming strategy, also consumable from `<foreach>`.
- The **A2A Server - Send Push Notification** operation now accepts a full `StreamingMessageResponse` payload (Task, Message, `TaskStatusUpdateEvent`, or `TaskArtifactUpdateEvent`).
- The **A2A Server - Update Task Status** and **A2A Server - Update Task Artifact** operations are uplifted to the A2A 1.0.0 event schemas, and each now declares only the concrete error types it raises.

#### [](#errors)Errors

- Added: `A2A:CONTENT_TYPE_UNSUPPORTED`, `A2A:INVALID_AGENT_RESPONSE`, `A2A:EXTENDED_CARD_UNCONFIGURED`, `A2A:EXTENSION_SUPPORT_REQUIRED`, and `A2A:VERSION_UNSUPPORTED`.
- Updated: The `A2A:UNAUTHORIZED` JSON-RPC code moved from `-32005` to `-32099` (`-32005` is now the code for `CONTENT_TYPE_UNSUPPORTED`). Every error type now also carries a `google.rpc.ErrorInfo` reason string.
- Dropped: `A2A:JSON_RPC_ERROR` (the umbrella parent type), `A2A:METHOD_NOT_FOUND`, and `A2A:REQUEST_TIMEOUT`. Each operation now declares only the concrete error types it actually raises, so verify your error handling after upgrading.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.8 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A protocol</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.0</p></td>
</tr>
</tbody>
</table>

## [](#1-1-1)1.1.1

**March 19, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.8 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A protocol</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.3.0</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The A2A server now validates that the generated task ID and context ID match the callback results from <strong>A2A Server - Task Listener</strong> for both Task and Message response types.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21503190</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-1-0)1.1.0

**March 2, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.8 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A protocol</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.3.0</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Use the new <strong>A2A Server - Authorization Listener</strong> source to add authoritative checks for implicit methods such as <code>tasks/get</code>, <code>tasks/cancel</code>, <code>tasks/resubscribe</code>, <code>tasks/pushNotificationConfig/list</code>, <code>tasks/pushNotificationConfig/get</code>, or <code>tasks/pushNotificationConfig/delete</code>. This is a critical security feature missing in earlier versions of the connector. For more information, see the <a href="https://docs.mulesoft.com/a2a-connector/latest/a2a-connector-reference" class="xref page">A2A Connector Reference</a>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21227405</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A2A Connector now removes the trailing <code>/</code> to the agent card path in the A2A Client. This change prevents 307 redirect issues that occurred in specific scenarios when the trailing <code>/</code> was present.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21341381</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-2)1.0.2

**February 24, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.8 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A protocol</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.3.0</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>A2A Server - Task Listener</strong> source now correctly returns an error when the Mule flow produces an unexpected response type instead of a valid Task or Message. Previously, an invalid response type could cause the flow to hang indefinitely.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20999176</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-1)1.0.1

**January 8, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.8 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A protocol</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.3.0</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataSense is updated to suggest the structure of the payload emitted from the <strong>A2A Server - On Task Stream Listener</strong> source.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20657926</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-0)1.0.0

**December 17, 2025**

### What’s New

- There is now a clear distinction in the naming between client and server operations/sources.
- A2A Connector now supports the new **A2A Client - Send Stream Message**, **A2A Client - Task Resubscribe**, **A2A Server - Send Push Notification**, **A2A Server - Update Task Artifact**, and **A2A Server - Update Task Status** operations.
- A2A Connector now supports the new **A2A Server - On Task Stream Listener** source.
- In the **A2A Server - On Push Notification Set Listener** source, **Response Timeout** is now **Push notification request timeout**, and **Response Timeout Unit** is now **Request Timeout Unit**.
- Push notifications on the A2A server side are no longer supported unless the **A2A Server - On Push Notification Set Listener** source is defined.
- The server now performs out-of-the-box context ID and task ID validations for tasks associated with the application.
- The server now supports task cancellation via the `tasks/cancel` method.
- A2A Connector now includes the `A2A:TASK_NOT_CANCELABLE` and `A2A:UNSUPPORTED_OPERATION` errors for all operations.
- A2A Connector no longer includes the `A2A:TASK_ALREADY_COMPLETED` error for all operations.
- A2A Connector now uses the A2A Java SDK for request and response validations, which enhances reliability.
- In the Server connection type, **Card** is replaced with either **Card Json** or **Card Path** to define the agent card.
- The **Agent Card**, **Agent Skill**, **Agent Capabilities**, **Agent Extension**, **Agent Provider**, **Security Requirement**, **Http Security Scheme**, **Api Key Security Scheme**, **Oauth2 Security Scheme**, **Oauth2 Flows**, **Implicit Oauth2 Flows**, **Oauth2 Scope**, **Password Oauth2 Flows**, **Client Credentials Oauth2 Flows**, **Authorization Code Oauth2 Flows**, and **Open Id Connect Security Scheme** types are no longer supported.

For more information, see [Upgrading and Migrating A2A Connector](https://docs.mulesoft.com/a2a-connector/latest/a2a-connector-upgrade-migrate) and [A2A Connector Reference](https://docs.mulesoft.com/a2a-connector/latest/a2a-connector-reference).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.8 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A protocol</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.3.0</p></td>
</tr>
</tbody>
</table>

## [](#0-4-0-beta)0.4.0-BETA

**September 30, 2025**

### What’s New

- A2A Connector now uses A2A protocol 0.3.0 instead of 0.2.3.
- The connector now supports the new **Additional Properties** field for the **Cancel Task**, **Delete Push Notification Config**, **Get Card**, **Get Push Notification Config**, **Get Task**, **List Push Notification Configs**, **Send Message**, and **Set Push Notification Config** operations. Use this field to specify the type of client (such as an agent, a user, or others) that forwards the request to the agent for Agent Fabric.
- The public endpoint to fetch the agent card is updated from `/.well-known/agent.json` to `/.well-known/agent-card.json`.
- The Client connection type now supports the new **Get Push Notification Config**, **Set Push Notification Config**, **List Push Notification Configs**, and **Delete Push Notification Config** operations.
- The Server connection type now supports the **On Push Notification Set Listener** source, to handle incoming requests with push notification configuration data. This source validates the push notification configuration before routing the request to the **Task Listener** source.
- The Agent Card type now includes the new **Protocol Version** field to indicate the A2A specification version the agent is running on.
- The connector no longer supports the **Send Task** operation.
- The connector now includes the `A2A:PUSH_NOTIFICATION_UNSUPPORTED` error for **Delete Push Notification Config**, **Get Push Notification Config**, **List Push Notification Configs**, and **Set Push Notification Config** operations.
- The Request Attributes type now includes the **Task Id**, and **Context Id** fields.

For more information, see the [A2A Connector Reference](https://docs.mulesoft.com/a2a-connector/latest/a2a-connector-reference).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.4 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A protocol</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.3.0</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A2A Connector for Agent Conductor now uses the latest A2A protocol version’s type definitions to ensure proper functioning.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19128112</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#0-3-0-beta)0.3.0-BETA

**August 6, 2025**

### What’s New

- A2A Connector now supports distributed tracing.
- These types are added:
    
    - Certificate Data
    - Certificate Extension
    - Alternative Name Data
    - Principal Data
    - X500 Principal Data
    - Public Key Data
    - Serial Number Data
- The Request Attributes type now includes the **Version**, **Scheme**, **Method**, **Local Address**, **Remote Address**, and **Client Certificate** fields.

For more information, see the [A2A Connector Reference](https://docs.mulesoft.com/a2a-connector/latest/a2a-connector-reference).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.4 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A protocol</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.2.3</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Task history exceptions no longer abort the correct execution of the flow. Task history failures are now logged but do not affect the A2A response sent to the client.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19127970</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Disabling task history now properly bypasses task history processing. Task history processing no longer performs unnecessary serialization when disabled, improving performance and preventing serialization failures.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19128017</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#0-2-0-beta)0.2.0-BETA

**July 29, 2025**

### What’s New

- A2A Connector now uses A2A protocol 0.2.3 instead of 0.1.0.
- The Client connection type now supports default headers.
- The **Get Card** and **Send Message** operations are added.
- A2A Connector now supports task history, and the `A2A:TASK_ALREADY_COMPLETED` and `A2A:TASK_NOT_FOUND` errors are included in all operations.
- These types are added:
    
    - Agent Extension
    - Security Requirement
    - Http Security Scheme
    - Api Key Security Scheme
    - Oauth2 Security Scheme
    - Oauth2 Flows
    - Implicit Oauth2 Flows
    - Oauth2 Scope
    - Password Oauth2 Flows
    - Client Credentials Oauth2 Flows
    - Authorization Code Oauth2 Flows
    - Open Id Connect Security Scheme

For more information, see the [A2A Connector Reference](https://docs.mulesoft.com/a2a-connector/latest/a2a-connector-reference).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.4 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A protocol</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.2.3</p></td>
</tr>
</tbody>
</table>

## [](#0-1-0-beta)0.1.0-BETA

**May 27, 2025**

### What’s New

This is a new connector.

Unresolved include directive in modules/ROOT/pages/connector/a2a-connector-release-notes-mule-4.adoc - include::connectors::partial$beta-connector-disclaimer.adoc\[\]

For more information, see the [A2A Connector User Guide](https://docs.mulesoft.com/a2a-connector/latest/).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.4 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A protocol</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.1.0</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [A2A Connector User Guide](https://docs.mulesoft.com/a2a-connector/latest/)
- [A2A Connector Reference](https://docs.mulesoft.com/a2a-connector/latest/a2a-connector-reference)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)