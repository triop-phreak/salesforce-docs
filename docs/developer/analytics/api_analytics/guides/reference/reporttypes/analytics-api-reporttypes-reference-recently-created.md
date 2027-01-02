---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28fa9143ffd7f926b93198cba6087c6b22d8dcb20fdca8995e6b1f34a226f5b1
title: Recently Created Reports
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/reference/reporttypes/analytics-api-reporttypes-reference-recently-created.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-reporttypes-reference-recently-created.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c3b571c122c301583dd7947908bd8a71cbc8a978be35e0c1f9bd9df39b825f0
products:
  - CRM Analytics
---

# Recently Created Reports

Get the list of recently created reports for a particular report type for the current user or any other users.

## Syntax

**URI:** `/services/data/<latest API version>/analytics/report-types/<report-type-API-name>/recent-reports`

**Formats:** JSON

**HTTP Methods**

|Method|Description|
|------|-----------|
|`GET`|Returns a list of recently created reports for a specific report type.|

**Parameters**

|Parameter|Description|
|---------|-----------|
|`pageSize`|`Integer` Required for `GET` calls. Specifies number of recently created reports to return.|
|`isCurrentUser`|`Boolean` Optional for `GET` calls. Specifies if results are limited to current user (`true`) or all other users (`false`). Default value is `false`.|
|`offset`|`Integer` Optional for `GET` calls. Specifies offset of returned report list. Default value is `0`.|

## GET Response Body

The response body is a list of the recently created reports for the report type.

|Property|Description|
|--------|-----------|
|`createdByUser`|Name of user who created report.|
|`createdDate`|Timestamp of report creation.|
|`id`|Id of report.|
|`name`|Name of report.|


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

