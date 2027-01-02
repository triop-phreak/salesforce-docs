---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98a9d9fe639cfdfee794ca8972a34b2bd36d0682cbc635880e627494910442c1
title: "Type Alias: DashboardProps"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/DashboardProps.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/DashboardProps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 648c3e1d57a326aa93d7516e16eb9c96645e6ce0651d78f78742a7411b0cce3e
products:
  - Tableau Next
---
# Type Alias: DashboardProps

> **DashboardProps**: `ComponentProps` & `object`

Defines the additional properties for an AnalyticsDashboard component

## Type declaration

### customViewId?

> `optional` **customViewId**: `string`

The custom view ID to apply saved filter state to the dashboard. Used for preserving dashboard interactivity context (e.g., in Slack integrations).

### hideHeader?

> `optional` **hideHeader**: `boolean`

Indicates whether the dashboard header is hidden (`true`) or not (`false`). Default is `false`.

### pageName?

> `optional` **pageName**: `string`

The current page name for the dashboard.

## Example

```typescript
import { AnalyticsDashboard } from "@salesforce/analytics-embedding-sdk";
import type { DashboardProps } from "@salesforce/analytics-embedding-sdk";

const dashboardProps: DashboardProps = {
  parentIdOrElement: "dashboard-container",
  idOrApiName: "My_Dashboard_1",
  pageName: "Sales_Overview",
  customViewId: "f5f0e1234aabcde67890",
  hideHeader: false,
};

const dashboard = new AnalyticsDashboard(dashboardProps);
await dashboard.render();
```

**Multi-org Note:** In multi-org scenarios, always specify the `orgUrl` property to indicate which org the dashboard exists in. The `orgUrl` must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`).
