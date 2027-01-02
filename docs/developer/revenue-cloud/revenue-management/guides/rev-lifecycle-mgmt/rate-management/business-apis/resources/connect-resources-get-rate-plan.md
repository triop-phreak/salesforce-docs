---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee76fe9ca6b168691f4dcb95b19e948a86d3ec68aa92f7afd17e74910eeb9d80
title: Rate Plan (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/rate-management/business-apis/resources/connect-resources-get-rate-plan.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-rate-plan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf0a9ad22c9bed2beb2ffa695647825a03415973e1cc43e95929560f938c905f
products:
  - Revenue Cloud
---

# Rate Plan (GET)

Get a rate plan for a specified set of context input. Use this API to retrieve rate cards, rate card entries, and related adjustments based on the filter criteria for the context input.

Keep these considerations in mind when you use this API.

-   This API request supports one pricebook and one sellable product.
-   The ID of the product is required to invoke this API.
-   Invoke this API even if a hydrated context is available to fetch the rate card, rate card entry, and adjustment details.

## Special Access Rules

The org must have the Rate Management: Run Time User permission set to use this API. Additionally, the org must also have a default usage rating discovery procedure defined in the Revenue Settings from Setup.

## Resource


```nolang
/connect/core-rating/rate-plan
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com​/services​/data/v68.0/connect/​core-rating/rate-plan​?contextId=858a3ad3e5a0e​5c319652a6ab92f6​fdb2b4fa8be72b390506​d014596c6da62c9&procedure​ApiName=Sample​Procedure
```

## Available Version

62.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`contextId`|String|ID of the context to specify as an input to the procedure.|Required|62.0|
|`procedure​ApiName`|String|API name of the procedure to be executed.|Required|62.0|

## Response Body for GET

[Rate Plan Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-rate-plan-response.md)

