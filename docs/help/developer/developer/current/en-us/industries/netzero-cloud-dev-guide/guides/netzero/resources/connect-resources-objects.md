---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5987afa4832503fec7f7ece1914c709103ba3af1be5209ef501fb167f0083d5d
title: Retrieve the List of Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/resources/connect-resources-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-resources-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b4a8461976dfc64140cd513d1158bd73e169a4383991216d06cda9fdcf172e2
products:
  - Net Zero
---

# Retrieve the List of Objects

Retrieve the list of objects for a specified feature.

## Resource


```nolang
/connect/industries/${featureName}/objects
```

## Resource Example


```nolang
/connect/industries/dataloading/objects?entityType=standard&offset=0&limit=100
```

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`entityType`|String|The type of objects. The API returns only the objects filtered by the object type.|Optional|58.0|
|`limit`|Integer|The maximum number of objects that are returned for a single request. <br/>**Note**:<br/>To configure pagination, either provide values for the `offset` and `limit` parameters together, or provide no values, at all. If neither `offset` nor `limit` parameters are provided, then all of the available records are returned.|Optional|58.0|
|`offset`|Integer|The starting point within the sorted list of objects. <br/>**Note**:<br/>To configure pagination, either provide values for the `offset` and `limit` parameters together, or provide no values, at all. If neither `offset` nor `limit` parameters are provided, then all of the available records are returned.|Optional|58.0|

## Response Body for GET

[Feature Objects Result](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/responses/connect-responses-feature-objects-result.md)

