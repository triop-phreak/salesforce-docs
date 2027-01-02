---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb222589ac5a51ef455db8a735aaf6b02a23e178a439f795c06c73e4865489ff
title: "Type Alias: DashboardMetadata"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/DashboardMetadata.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/DashboardMetadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ff3dacbab224c57f060fabd04685169a2aa8340d4f56d27b4a10e11c35340e1
products:
  - Tableau Next
---
# Type Alias: DashboardMetadata

> **DashboardMetadata**: `object`

Represents the metadata for an AnalyticsDashboard component.

## Type declaration

### cacheableKey

> **cacheableKey**: `string`

Required. The cacheable key for the dashboard.

### createdBy

> **createdBy**: `object`

Required. The creator of the dashboard.

### createdBy.id

> **id**: `string`

Required. The user ID for the creator of the dashboard.

### createdBy.name

> **name**: `string`

Required. The user name for the creator of the dashboard.

### createdDate

> **createdDate**: `string`

Required. The created date of the dashboard.

### description

> **description**: `string`

Required. The description for the dashboard.

### id

> **id**: `string`

Required. The ID of the dashboard.

### label

> **label**: `string`

Required. The label for the dashboard.

### layouts

> **layouts**: [`Layout`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Layout.md)[]

Required. A list of layouts for the dashboard.

### name

> **name**: `string`

Required. The API name of the dashboard.

### style

> **style**: [`Style`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Style.md)

Required. The style for the dashboard.

### url

> **url**: `string`

Required. The URL for the dashboard.

### widgets

> **widgets**: [`Widget`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Widget.md)[]

Required. A list of widgets for the dashboard.

### workspaceApiName

> **workspaceApiName**: `string`

Required. The workspace API name for the dashboard.
