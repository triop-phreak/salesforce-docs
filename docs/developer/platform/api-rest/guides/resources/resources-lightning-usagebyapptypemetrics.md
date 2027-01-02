---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9956fe6a497e6dc36573affa23c254bddbcc993ee39d8b9ec237040de6e2cdca
title: Lightning Usage by App Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-lightning-usagebyapptypemetrics.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-lightning-usagebyapptypemetrics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6888d739fd49656705a64e97c72661a4fc52fd3e5c43394b62db063940bbed3
products:
  - Salesforce Platform
---

# Lightning Usage by App Type

Returns the total number of Lightning Experience and Salesforce Mobile users. This resource is available in REST API version 44.0 and later.

Use this object with the following APIs:

-   Platform
-   Metadata API
-   Tooling API

## Syntax

**URI:** `/services/data/vXX.X/sobjects/LightningUsageByAppTypeMetrics`

**Formats:** JSON, XML

**HTTP methods:** GET

**Request parameters**

|Parameter|Description|
|---------|-----------|
|`AppExperience`|The app used: Salesforce Mobile or Lightning Experience.|
|`MetricsDate`|The date the data was recorded.|
|`UserID`|The user ID.|

## Example

```nolang
SELECT MetricsDate,user.profile.name,COUNT_DISTINCT(user.id) Total FROM LightningUsageByAppTypeMetrics WHERE MetricsDate = LAST_N_DAYS:30 AND AppExperience = 'Salesforce Mobile' GROUP BY MetricsDate,user.profile.name
```

