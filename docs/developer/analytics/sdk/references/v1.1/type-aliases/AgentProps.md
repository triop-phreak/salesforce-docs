---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2ecf1be765f08916eea0d7ad57966a55a15236297b96c6be2b48044a6dd61b9
title: "Type Alias: AgentProps"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/AgentProps.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/AgentProps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b58724b0899fee33b04ee0adcff8059a67d1f9941111804cfc6949428c19ec39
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

> `optional` **contextConfig**: [`AgentContextConfig`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/AgentContextConfig.md)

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

> `optional` **styleTokens**: [`AgentStyleTokens`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/AgentStyleTokens.md)

The style tokens for theming the agent UI. See `AgentStyleTokens` for available tokens.

### welcomeText?

> `optional` **welcomeText**: `string`

The initial welcome message displayed before the user sends a message.

## Examples

```typescript
// Single-context mode
import {AnalyticsAgent, AgentContextType} from '@salesforce/analytics-embedding-sdk';
import type {AgentProps} from '@salesforce/analytics-embedding-sdk';

const agentProps: AgentProps = {
    parentIdOrElement: 'agent-container',
    idOrApiName: '0Xxfib0000000xxxxx',
    contextConfig: {
        contextType: AgentContextType.DASHBOARD,
        contextTypeIdOrApiName: 'My_Dashboard_1'
    },
    showHeader: true,
    agentName: 'Sales Insights',
    welcomeText: 'Ask me anything about your sales data.'
};
```

```typescript
// Multi-component mode (omit contextConfig)
import {AnalyticsAgent} from '@salesforce/analytics-embedding-sdk';
import type {AgentProps} from '@salesforce/analytics-embedding-sdk';

const agentProps: AgentProps = {
    parentIdOrElement: 'agent-container',
    idOrApiName: '0Xxfib0000000xxxxx',
    showHeader: true,
    showHeaderActions: true
};
```
