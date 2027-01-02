---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d67f28984826c5b88f6f1cf5dac966da9d7530b078de8aad2601a5737a4395c8
title: Group Rating Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-group-rating-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-rating-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 097bb9ea7da3bc781b1492e8117fd306e604925d18765a34e105feb8dc8b7b88
products:
  - Insurance
---

# Group Rating Input

Input representation for the Group Benefits Group Rating API.

## JSON Example


```nolang
{
  "batchSize": 200,
  "quoteLineItemIds": [
    "0qvp00000004C9wAAE"
  ],
  "ratingDate": "2025-01-01"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`batchSize`|Integer|Number of records to process in each batch for the rating calculation.<br/>The default value is 5.|Optional|65.0|
|`quoteLineItemIds`|String[]|List of quote line item IDs of the root plan.|Optional|65.0|
|`ratingDate`|String|Date to use for the rating calculation. If not specified, the API uses the effective date of the quote.|Optional|65.0|

