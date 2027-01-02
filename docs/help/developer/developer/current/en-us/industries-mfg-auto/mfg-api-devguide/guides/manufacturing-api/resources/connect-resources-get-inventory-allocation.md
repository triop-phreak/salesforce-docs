---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83cac5e10e22a3831c8fd82316d073b7a1a9f49cd455cdf36060864edf87b1dd
title: Inventory Allocation (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/resources/connect-resources-get-inventory-allocation.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-resources-get-inventory-allocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a911a705e2318f3dd505345404f7e155041a78453dac4fc30d4a85a7db941f72
products:
  - Manufacturing
---

# Inventory Allocation (GET)

Fetches the allocation status, quantities, and source locations for all line items associated with a given entity.

## Resource


```nolang
/connect/inventory/allocation/${sourceId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v66.0/connect/inventory/allocation/${sourceId}
```

## Available Version

66.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`pageNumber`|Integer|The page number to return.|Optional|66.0|
|`pageSize`|Integer|The number of line item allocation records to return per page.|Optional|66.0|
|`status`|String|Filters results by allocation status.|Optional|66.0|

## Response Body for GET

[Get Inventory Allocation Output](https://developer.salesforce.com/docs/industries/mfg-api-devguide/responses/connect-responses-get-inventory-allocation-output.md)

