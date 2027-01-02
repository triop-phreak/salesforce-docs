---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3f746189a3fdb1d03c4bea4a4bca7e7b6e9512fb0dd3cf6a9cf7169fa086a52
title: Hide and Unhide Report Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/reference/reporttypes/analytics-api-reporttypes-reference-hide-unhide.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-reporttypes-reference-hide-unhide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65537ed33b6b391c57804c10cf50bf4ef83a2edd831051de90e50fa3dcd40d46
products:
  - CRM Analytics
---

# Hide and Unhide Report Types

Update hidden state of report types (`PATCH`).

## Syntax

**URI:** `/services/data/<latest API version>/analytics/reports/show-hide-report_type`

**Formats:** JSON

**HTTP Methods**

|Method|Description|
|------|-----------|
|`PATCH`|Sets the `hidden` parameter to `true` or `false` for a specific report type.|

**Parameters**

|Parameter|Description|
|---------|-----------|
|`templateId`|Required for `PATCH` calls. Specifies report type API name.|
|`hidden`|Required for `PATCH` calls. Specifies if report type is hidden (`true`) or not (`false`).|


## Example

**Sample Request Body**

Hide a report type

```nolang
{
   "templateId" : <Report Type API Name>,
   "hidden" : "true"
}
```

Show a report type

```nolang
{
   "templateId" : <Report Type API Name>,
   "hidden" : "false"
}
```

