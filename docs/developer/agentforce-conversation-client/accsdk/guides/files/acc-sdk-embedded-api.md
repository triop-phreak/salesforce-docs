---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44a151a86cfa4a279eff918ca4a575db27a81cdbe8cbd0464fcb617a449f1d98
title: ACC Web SDK API for Embedded Conversations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-conversation-client/accsdk/guides/files/acc-sdk-embedded-api.md
canonical_url: https://developer.salesforce.com/docs/platform/accsdk/guide/acc-sdk-embedded-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b973de02aa1585af59ac64b82c643b4aa8d07d024a3ea4e6a0094d5850f9eca4
products:
  - Agentforce
---
# ACC Web SDK API for Embedded Conversations

Use the Agentforce Conversation Client (ACC) Web SDK API to open or close an embedded conversation panel, send requests to an Employee Agent, and provide context from your web app.

Call the methods on the object returned by `embedAgentforceClient()`, called the embed handle. These methods use the existing embedded panel and its conversation session.

### Prerequisites

Install `@salesforce/agentforce-conversation-client` and initialize the embedded client. For setup instructions, see [Integrate the Agentforce Conversation Client Web SDK](https://developer.salesforce.com/docs/platform/accsdk/guide/acc-sdk-integrate.md).

Keep the handle returned by `embedAgentforceClient()`. If your app uses the UI bundle, use `getAccEmbed()` to get the handle after the client is initialized.

```javascript
import { getAccEmbed } from
  '@salesforce/agentforce-conversation-client/ui-bundle';

const AGENT_ID = 'YOUR_EMPLOYEE_AGENT_ID';
const embed = getAccEmbed();
if (!embed) {
  throw new Error('Initialize the embedded client before calling its methods.');
}
```

Check that `getAccEmbed()` returns a handle before calling its methods. In the examples, `embed` is the handle and `AGENT_ID` is your Employee Agent ID. Replace `YOUR_EMPLOYEE_AGENT_ID` with the ID from your org. See [Get Your Employee Agent ID](https://developer.salesforce.com/docs/platform/accsdk/guide/acc-sdk-get-acc-agent-id.md).

Run examples that use `await` in a JavaScript module or an asynchronous function.

### Web SDK Methods

Use these methods to control the panel and provide context for agent requests.

#### Open the Panel

**Signature:** `embed.open(botId?)`

To open the embedded conversation panel, call `open()`. To open it with a specific Employee Agent, pass the agent's ID as `botId`. This parameter is optional.

The method returns a Promise that resolves to `{ status: true }` when the embedded client confirms the operation.

```javascript
await embed.open(AGENT_ID);
```

To open the panel without specifying an Employee Agent ID:

```javascript
await embed.open();
```

#### Close the Panel

**Signature:** `embed.close()`

To close the embedded conversation panel, call `close()`. This method takes no parameters.

The method returns a Promise that resolves to `{ status: true }` when the embedded client confirms the operation.

```javascript
await embed.close();
```

#### Execute an Utterance

**Signature:** `embed.execute(utterance, botId)`

To send a text request, or utterance, to an Employee Agent, call `execute()`. Pass the request text as `utterance` and the agent's ID as `botId`. Both parameters are required.

The method returns a Promise that resolves to `{ status: true }` when the embedded client confirms the operation. Read the agent's response in the conversation panel. The returned object doesn't include the response text.

```javascript
await embed.execute('Tell me about property p_123', AGENT_ID);
```

#### Set Context Variables

**Signature:** `embed.setContext(variables, options?)`

To provide information from your web app for the agent to use, call `setContext()`. For example, pass a property ID so the agent can use it in a request about that property. The `variables` parameter is an array. Each entry has these fields.

| Field | Description | Example |
| --- | --- | --- |
| `name` | The context variable name | `'$Context.PropertyId'` |
| `value` | The value to provide | `'p_123'` |
| `type` | The type associated with the value | `'Text'` |

Use variable names and types that match your agent's configuration. To use these examples, configure your agent to use `$Context.PropertyId`.

By default, `setContext()` submits the update and returns `undefined`.

```javascript
const variables = [
  { name: '$Context.PropertyId', value: 'p_123', type: 'Text' },
];

embed.setContext(variables);
```

To wait for the client to confirm the context update, pass `{ awaitApplied: true }` as the optional `options` parameter. The returned Promise resolves to `{ applied }`.

```javascript
const { applied } = await embed.setContext(
  variables,
  { awaitApplied: true },
);

console.log('Context update confirmed', applied);
```

### Considerations

- **Sending requests:** `embed.execute()` accepts natural language requests. Passing an action name doesn't run the action directly. Requests run one at a time, in the order you send them.
- **Using context:** To send a request with updated context, use `await embed.setContext(variables, { awaitApplied: true })` before calling `embed.execute()`. Using `await` without this option doesn't wait for the context update.
- **Updating context:** If you use `{ awaitApplied: true }`, wait for the update to finish before calling `setContext()` again. A new call rejects the pending Promise, even if the new call doesn't use `{ awaitApplied: true }`.
- **Handling errors:** Handle rejected Promises from `open()`, `close()`, and `execute()`. If you use `{ awaitApplied: true }`, also handle rejected Promises from `setContext()`.

### Example: Set Context and Send a Request

This example opens the panel, waits for a context update, and sends a request that uses the context. It uses `try...catch` to illustrate error handling in your app. Initialize `embed`, replace `YOUR_EMPLOYEE_AGENT_ID` with your Employee Agent ID, and configure the context variable for that agent before running the example.

```javascript
try {
  const AGENT_ID = 'YOUR_EMPLOYEE_AGENT_ID';
  const variables = [
    { name: '$Context.PropertyId', value: 'p_123', type: 'Text' },
  ];

  await embed.open(AGENT_ID);
  await embed.setContext(variables, { awaitApplied: true });
  await embed.execute('Tell me about property p_123', AGENT_ID);
} catch (error) {
  console.error('Unable to complete the panel operation', error);
}
```

To control the native Agentforce side panel, see [ACC API for Lightning Experience](https://developer.salesforce.com/docs/platform/accsdk/guide/acc-api.md).
