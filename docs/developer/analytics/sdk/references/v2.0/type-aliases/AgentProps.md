---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6826de47a241dfcb8f43d42b5a70ea711d26d3f64960279d6b937f5b502ff8d5
title: "Type Alias: AgentProps"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/AgentProps.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/AgentProps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09f70eacadb35318bc539e757655c1cb0d2c9864f320fa71b6924d13b84c4a42
products:
  - Tableau Next
---
# Type Alias: AgentProps

> **AgentProps**: `Omit`\<`ComponentProps`, `"filters"`\> & `object`

Defines the properties for creating an `AnalyticsAgent` component.

The agent supports two operating modes:

- **Single-context mode:** Provide `contextConfig` to track a single analytics asset.
- **Multi-component mode:** Omit `contextConfig` to automatically track all embedded `AnalyticsDashboard` and `AnalyticsMetric` components on the page.

**Multi-org Note:** In multi-org scenarios, always specify the `orgUrl` property to indicate which org the agent exists in. The `orgUrl` must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`).

## Type declaration

### agentName?

> `optional` **agentName**: `string`

The custom display name for the agent. The default name is `'Analytics and Visualization'`.

### contextConfig?

> `optional` **contextConfig**: [`AgentContextConfig`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/AgentContextConfig.md)

Optional. The context configuration for the agent.
When provided, the agent runs in single-context mode and tracks only the specified component.
When omitted, the agent runs in multi-component mode and automatically tracks all embedded `AnalyticsDashboard` and `AnalyticsMetric` components on the page.

### idOrApiName

> **idOrApiName**: `string`

Required. The ID of the Agentforce agent to embed.

### showHeader?

> `optional` **showHeader**: `boolean`

A boolean value indicating whether to display the agent's header section or not. The default value is `false`.

### showHeaderActions?

> `optional` **showHeaderActions**: `boolean`

A boolean value indicating whether to display the agent's header actions, information and restart session, or not. The default value is `false`.

### styleTokens?

> `optional` **styleTokens**: [`AgentStyleTokens`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/AgentStyleTokens.md)

The style tokens for theming the agent UI. See `AgentStyleTokens` for available tokens.

### welcomeText?

> `optional` **welcomeText**: `string`

The initial welcome message displayed before the user sends a message.

## Examples

```typescript
// Single-context mode
import { AnalyticsAgent, AgentContextType } from "@salesforce/analytics-embedding-sdk";
import type { AgentProps } from "@salesforce/analytics-embedding-sdk";

const agentProps: AgentProps = {
  parentIdOrElement: "agent-container",
  idOrApiName: "0Xxfib0000000xxxxx",
  contextConfig: {
    contextType: AgentContextType.DASHBOARD,
    contextTypeIdOrApiName: "My_Dashboard_1",
  },
  showHeader: true,
  agentName: "Sales Insights",
  welcomeText: "Ask me anything about your sales data.",
};
```

```typescript
// Multi-component mode (omit contextConfig)
import { AnalyticsAgent } from "@salesforce/analytics-embedding-sdk";
import type { AgentProps } from "@salesforce/analytics-embedding-sdk";

const agentProps: AgentProps = {
  parentIdOrElement: "agent-container",
  idOrApiName: "0Xxfib0000000xxxxx",
  showHeader: true,
  showHeaderActions: true,
};
```
