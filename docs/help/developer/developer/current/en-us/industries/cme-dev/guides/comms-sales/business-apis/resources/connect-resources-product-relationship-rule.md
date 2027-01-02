---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 890227276f9dc04005b77bc3c762b80f8a381668bbed54863d365fda1c41bc8c
title: Search Product Relationship Rules (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/resources/connect-resources-product-relationship-rule.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-resources-product-relationship-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 765c2bfda834ac7be5c7ff4dc55f9dff16b34eac8db54f2de54d1730c213f6ff
products:
  - Industry Solutions
---

# Search Product Relationship Rules (GET)

List or search Relies On product relationship rules in a quote or order using a single scope filter.

## Resource


```nolang
/connect/comms-sales/product-relationship-rule
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/comms-sales/product-relationship-rule?mainProductId=01txx0000000AbcAAE&pageNumber=1&pageSize=25
```

Where, `YOUR_INSTANCE` is a variable.

## Available Version

68.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`correlationId`|String|Client-provided identifier used to trace this request across related logs and systems.|Optional|68.0|
|`fields`|String|Comma-separated list of fields to include in each returned product relationship rule.|Optional|68.0|
|`language`|String|Language code used for localized response messages and labels.|Optional|68.0|
|`mainProductClassificationId`|String|ID of the source product classification used as a scope filter.|Optional|68.0|
|`mainProductId`|String|ID of the source product used as a scope filter for matching rules.|Optional|68.0|
|`pageNumber`|Integer|Page number to return from the paginated rule list. Starts at `1`.|Optional|68.0|
|`pageSize`|Integer|Maximum number of rules to return in one page.|Optional|68.0|
|`relatedProductClassificationId`|String|ID of the related product classification used as a scope filter.|Optional|68.0|
|`relatedProductId`|String|ID of the related product used as a scope filter for matching rules.|Optional|68.0|

## Response Body for GET

[Product Relationship Rule Search Response](https://developer.salesforce.com/docs/industries/cme-dev/responses/connect-responses-product-relationship-search-output.md)

