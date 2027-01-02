---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c3ced057eb3d9ebe2c971952b7064992dd53f4265b9fe5956bc3a68209d63ee
title: "Type Alias: AgentContextConfig"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/AgentContextConfig.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/AgentContextConfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed85cce53581821fdaf978433db4bae14fe54af1615e050ca7aa4bac286d949f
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
import { AgentContextType } from "@salesforce/analytics-embedding-sdk";
import type { AgentContextConfig } from "@salesforce/analytics-embedding-sdk";

const contextConfig: AgentContextConfig = {
  contextType: AgentContextType.DASHBOARD,
  contextTypeIdOrApiName: "My_Dashboard_1",
};
```
