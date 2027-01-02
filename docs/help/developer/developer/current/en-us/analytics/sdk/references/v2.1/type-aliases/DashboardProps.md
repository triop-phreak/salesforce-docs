---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 003c65a102a0629f68fafb010cb6208b2e32d2190f42874228161aa3bd95855c
title: "Type Alias: DashboardProps"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/DashboardProps.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/DashboardProps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84e7c5e5acca63d88aca9dbc0423f5bd51b651f28bcf9f926d97eb5bdb324c3e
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
import {AnalyticsDashboard} from '@salesforce/analytics-embedding-sdk';
import type {DashboardProps} from '@salesforce/analytics-embedding-sdk';

const dashboardProps: DashboardProps = {
    parentIdOrElement: 'dashboard-container',
    idOrApiName: 'My_Dashboard_1',
    pageName: 'Sales_Overview',
    customViewId: 'f5f0e1234aabcde67890',
    hideHeader: false
};

const dashboard = new AnalyticsDashboard(dashboardProps);
await dashboard.render();
```

**Multi-org Note:** In multi-org scenarios, always specify the `orgUrl` property to indicate which org the dashboard exists in. The `orgUrl` must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`).
