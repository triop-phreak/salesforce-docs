---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d40d47115dbaa15db260758aedd687636c1574ff8e76968e7b0848a2c2960557
title: Report Type List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/reference/reporttypes/analytics-api-reporttypes-reference-list.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-reporttypes-reference-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f8ca1ac9531f1bc987eb69a0edb1dbf5c8fdab19f8f7a503549edfd574711c7
products:
  - CRM Analytics
---

# Report Type List

Return a list of report types.

## Syntax

**URI:** `/services/data/vXX.X/analytics/report-types`

**Formats:** JSON

**HTTP methods**

|Method|Description|
|------|-----------|
|`GET`|Returns a list of report types.|

## GET Response Body

An array of report type folder objects. Each object contains the following fields:

|Property|Type|Description|
|--------|----|-----------|
|`label`|String|The end user-facing name of the report type folder.|
|`report-types`|[report-types[]](#report-type-list)|An array of report types.|

**report-types[]**

An array of report type objects. Each object contains the following fields:

|Property|Type|Description|
|--------|----|-----------|
|`describeUrl`|String|A URL link to the report type’s metadata.|
|`description`|String|Optional. A description of the report type.|
|`isHidden`|Boolean|Indicates whether an administrator has hidden the report type (`true`) or not (`false`). Hidden report types don’t appear in the report builder when creating a report.|
|`isHistorical`|Boolean|Optional. `true` for historical tracking report types. If this property is missing, the value is assumed to be `false`.|
|`label`|String|The end user-facing name of the report type in the report builder.|
|`supportsJoinedFormat`|Boolean|Specifies whether a report type is compatible with joined reports (`true`) or not (`false`).|
|`type`|String|The API name of the report type.|

