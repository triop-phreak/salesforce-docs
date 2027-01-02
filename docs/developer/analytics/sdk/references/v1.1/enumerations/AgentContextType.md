---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb037f8cf2b3a3c2f6698fe24bd68285b867c44df19c1136b268b2e6086d0550
title: "Enumeration: AgentContextType"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/enumerations/AgentContextType.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/AgentContextType.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bc9f101923a555b774279c3c9779883bbcb0333b2bc133bfbe5321657b53281
products:
  - Tableau Next
---
# Enumeration: AgentContextType

Enum representing the context type for an `AnalyticsAgent` component.
The context type determines the analytical view or data scope for the agent to use.

Use these values with `AgentContextConfig.contextType` when configuring an agent in single-context mode.

## Example

```typescript
import {AnalyticsAgent, AgentContextType} from '@salesforce/analytics-embedding-sdk';

const agent = new AnalyticsAgent({
    parentIdOrElement: 'agent-container',
    idOrApiName: '0Xxfib0000000xxxxx',
    contextConfig: {
        contextType: AgentContextType.DASHBOARD,
        contextTypeIdOrApiName: 'My_Dashboard_1'
    }
});
```

## Enumeration Members

### DASHBOARD

> **DASHBOARD**: `"dashboard"`

Dashboard context. Configures the agent to use a dashboard as its data scope.

***

### METRIC

> **METRIC**: `"metric"`

Metric context. Configures the agent to use a metric as its data scope.

***

### SDM

> **SDM**: `"sdm"`

Semantic Model context. Configures the agent to use a Semantic Model as its data scope.
