---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e7d919fce0a364613903e87f236fdd976b4c1191f8ce2cf9a78fb68e379c211
title: "Type Alias: AgentProps"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/AgentProps.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/AgentProps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2d86175b187c408e36e4e2c081babf2f84ce3c5973eef706324cecb19e53aa5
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

### agentAvatar?

> `optional` **agentAvatar**: [`AgentAvatar`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/AgentAvatar.md)

The avatar override displayed next to inbound agent messages.

### agentName?

> `optional` **agentName**: `string`

The custom display name for the agent. The default name is `'Analytics and Visualization'`.

### contextConfig?

> `optional` **contextConfig**: [`AgentContextConfig`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/AgentContextConfig.md)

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

> `optional` **styleTokens**: [`AgentStyleTokens`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/AgentStyleTokens.md)

The style tokens for theming the agent UI. See `AgentStyleTokens` for available tokens.

### welcomeImage?

> `optional` **welcomeImage**: [`WelcomeImage`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/WelcomeImage.md)

The image override displayed on the agent welcome screen.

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
