---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 065906cac9240bba819527705154dffb8f59c354c2c8a93b14e2594e6df236d7
title: "Type Alias: AgentContextConfig"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/AgentContextConfig.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/AgentContextConfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d28dfc6a6d07344b157f174f72fa94d7b3562086fe6d5542c7ea71a6e233d541
products:
  - Tableau Next
---
# Type Alias: AgentContextConfig

> **AgentContextConfig**: `object`

Defines the context configuration for an `AnalyticsAgent` component.

Both `contextType` and `contextTypeIdOrApiName` must be provided together.
When provided as `contextConfig` in `AgentProps`, the agent runs in single-context mode and tracks only the specified component.
When `contextConfig` is omitted from `AgentProps`, the agent runs in multi-component mode and automatically tracks all embedded analytics components on the page.

## Type declaration

### contextType

> **contextType**: [`AgentContextType`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/AgentContextType.md)

Required. The type of the asset to configure the agent for.
Must be a valid `AgentContextType` enum value (`SDM`, `METRIC`, or `DASHBOARD`).

### contextTypeIdOrApiName

> **contextTypeIdOrApiName**: `string`

Required. The unique ID or API name of the asset to configure the agent for.
This must reference an asset that exists in the same org as the agent.

## Example

```typescript
import {AgentContextType} from '@salesforce/analytics-embedding-sdk';
import type {AgentContextConfig} from '@salesforce/analytics-embedding-sdk';

const contextConfig: AgentContextConfig = {
    contextType: AgentContextType.DASHBOARD,
    contextTypeIdOrApiName: 'My_Dashboard_1'
};
```
