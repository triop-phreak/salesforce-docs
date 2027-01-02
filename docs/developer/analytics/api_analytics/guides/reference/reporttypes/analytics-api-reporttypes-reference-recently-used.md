---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d8198cd01eb56316a2750965f595917b0c6d336b9b19a19bf62d42c7c485e69
title: Recently Used Report Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/reference/reporttypes/analytics-api-reporttypes-reference-recently-used.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-reporttypes-reference-recently-used.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2149adb696b9ce41cacdc2ed713f03862c27e68569c35e78c664f81f5e39c8eb
products:
  - CRM Analytics
---

# Recently Used Report Types

Get the list of report types used in the 50 reports most recently created by the current user.

## Syntax

**URI:** `/services/data/<latest API version>/analytics/report-types/recent/by-user`

**Formats:** JSON

**HTTP Methods**

|Method|Description|
|------|-----------|
|`GET`|Returns a list of report types used by reports recently created by the current user.|

## GET Response Body

The response body is a list of the report types used in reports recently created by the user.

|Property|Description|
|--------|-----------|
|`describeUrl`|A URL link to the report type’s metadata.|
|`isCustomReportType`|Indicates whether a report type is custom (`true`) or not (`false`).|
|`isHidden`|Indicates whether an administrator has hidden the report type (`true`) or not (`false`). Hidden report types don’t appear in the report builder when creating a report.|
|`isHistorical`|Indicates whether it’s a historical tracking report type (`true`) or not (`false`).|
|`label`|The display name of the report type.|
|`lastUsedDate`|Timestamp when the report type was last used.|
|`supportsJoinedFormat`|Indicates whether a report type is compatible with joined reports (`true`) or not (`false`).|
|`type`|The API name of the report type.|


## Example

**Sample Request**

```nolang
analytics/report-types/AccountList/recent-reports?pageSize=3&isCurrentUser=true&offset=3
```

**Sample Response**

```nolang
[ 
   {
      "createdByUser" : "Admin User",
      "createdDate" : "2021-11-03T17:31:53.000+0000",
      "id" : "00Oxx0000011ghvEAA",
      "name" : "New Accounts Report1"
   }, 
   {
      "createdByUser" : "Admin User",
      "createdDate" : "2021-10-19T17:20:44.000+0000",
      "id" : "00Oxx0000011gLVEAY",
      "name" : "Sample Report: # of Accounts"
   }
]
```

