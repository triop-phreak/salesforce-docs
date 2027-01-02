---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9858c5c0dbf44f0e2fd044bdf5516d91bcc1a68da2e38df92575cb68a11366a0
title: Get Linear Relationship Candidates (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/resources/connect-resources-linear-relationship-candidates.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-resources-linear-relationship-candidates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 909e316c2f690010456950672ff221dd8ffc3abe51fc738631d23efc68ad30d5
products:
  - Industry Solutions
---

# Get Linear Relationship Candidates (GET)

Retrieve eligible related line items and applicable Relies On rules for a source line item.

## Resource


```nolang
/connect/comms-sales/linear-relationships/LINE_ITEM_ID/candidates
```

Where, `LINE_ITEM_ID` is a variable.

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/comms-sales/linear-relationships/801xx0000012AbcAAE/candidates?linkStatus=unlinked&offset=0&pageSize=25
```

Where, `YOUR_INSTANCE` is a variable.

## Available Version

68.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`lineItemId`|String|Source line item ID for which candidates are retrieved.|Required|68.0|
|`linkStatus`|String|Filter by candidate status, such as `linked` or `unlinked`.|Optional|68.0|
|`offset`|Integer|Offset for paginated candidate results.|Optional|68.0|
|`pageSize`|Integer|Maximum number of candidate items returned in one response page.|Optional|68.0|

## Response Body for GET

[Linear Relationship Candidates Response](https://developer.salesforce.com/docs/industries/cme-dev/responses/connect-responses-linear-relationship-candidates-output.md)

