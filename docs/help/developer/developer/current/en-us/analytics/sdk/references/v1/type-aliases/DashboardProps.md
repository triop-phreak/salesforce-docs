---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf21e50fec3a3cfb601b33142cdf3edbd63f70ca82cde5fa905041abdda56c30
title: "Type Alias: DashboardProps"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/DashboardProps.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/DashboardProps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83e8cc18ac997002b8a3ddb71dbcdf61f1c30a6df08b7b8066d0adbc87d350b7
products:
  - Tableau Next
---
# Type Alias: DashboardProps

> **DashboardProps**: `ComponentProps` & `object`

Defines the properties for a dashboard component.

In multi org scenarios, always specify the `orgUrl` property to indicate which org the dashboard exists in. The `orgUrl` must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`).

## Type declaration

### hideHeader?

> `optional` **hideHeader**: `boolean`

Indicates whether the dashboard header is hidden (`true`) or not (`false`). Default is `false`.

### pageName?

> `optional` **pageName**: `string`

The current page name for the dashboard.
