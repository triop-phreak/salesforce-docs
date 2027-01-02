---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 132210bae54bf02d749f23d779a04597e4b6066d0e3f6e92c38a81742288e8f5
title: "Type Alias: DashboardMetadata"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/DashboardMetadata.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/DashboardMetadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca34006367344783f3703e2440309493bb7972e89cb95c67690e7f955c59d745
products:
  - Tableau Next
---
# Type Alias: DashboardMetadata

> **DashboardMetadata**: `object`

Represents the metadata for an `AnalyticsDashboard` component.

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

> **layouts**: [`Layout`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/Layout.md)[]

Required. A list of layouts for the dashboard.

### name

> **name**: `string`

Required. The API name of the dashboard.

### style

> **style**: [`Style`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/Style.md)

Required. The style for the dashboard.

### url

> **url**: `string`

Required. The URL for the dashboard.

### widgets

> **widgets**: [`Widget`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/Widget.md)[]

Required. A list of widgets for the dashboard.

### workspaceApiName

> **workspaceApiName**: `string`

Required. The workspace API name for the dashboard.
