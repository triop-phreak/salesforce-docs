---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bb340a201649e15643720d3c6f2ec1338e31c3fe89d48957bfbdea41af5a8c3
title: "Enumeration: AgentContextType"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/enumerations/AgentContextType.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/AgentContextType.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff693229331dd7d570d601e1d2962471de5e9b589af23e4df14a99e22d052f37
products:
  - Tableau Next
---
# Enumeration: AgentContextType

Enum representing the context type for an `AnalyticsAgent` component.
The context type determines the analytical view or data scope for the agent to use.

Use these values with `AgentContextConfig.contextType` when configuring an agent in single-context mode.

## Example

```typescript
import { AnalyticsAgent, AgentContextType } from "@salesforce/analytics-embedding-sdk";

const agent = new AnalyticsAgent({
  parentIdOrElement: "agent-container",
  idOrApiName: "0Xxfib0000000xxxxx",
  contextConfig: {
    contextType: AgentContextType.DASHBOARD,
    contextTypeIdOrApiName: "My_Dashboard_1",
  },
});
```

## Enumeration Members

### DASHBOARD

> **DASHBOARD**: `"dashboard"`

Dashboard context. Configures the agent to use a dashboard as its data scope.

---

### METRIC

> **METRIC**: `"metric"`

Metric context. Configures the agent to use a metric as its data scope.

---

### SDM

> **SDM**: `"sdm"`

Semantic Model context. Configures the agent to use a Semantic Model as its data scope.
