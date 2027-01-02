---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c843bb9022793879d28491354b926a7c46b9b6207795b0be2a92514af6c0f6b
title: Add Eligible Product Clause Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-insurance-add-eligible-product-clauses-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-add-eligible-product-clauses-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4a4867cc8df2715aa1c2b96d3188a5db1febeb26c4bdd2e48dbedec99a2e815
products:
  - Insurance
---

# Add Eligible Product Clause Input

Input representation for adding eligible product clauses.

## JSON Example


```nolang
{
  "quoteId": "0Q0xx0000000001AAA",
  "quoteLineItemId": "0QLxx0000000002BBB",
  "contextId": "0j5xx0000000003CCC",
  "instanceKey": ["Auto", "Liability"],
  "insuranceProductClauses": [
    {
      "insuranceProductClauseId": "0j4xx0000000004DDD",
      "effectiveDate": "2025-01-01",
      "expirationDate": "2025-12-31"
    }
  ],
  "options": {
    "saveContext": false
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextId`|String|ID of the context.|Required if `quoteId` isn't specified|65.0|
|`instanceKey`|String[]|List of product instance IDs from the root product to the target quote line item.|Required if `quoteLineItemId` isn't specified|65.0|
|`insurance​Product​Clauses`|[Insurance Product Clause Input[]](connect-requests-insurance-product-clause-input.md)|List of insurance product clauses to add.|Required|65.0|
|`options`|[Add Eligible Product Clauses Options Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-add-eligible-product-clauses-options-input.md)|Options for adding eligible product clauses.|Optional|65.0|
|`quoteId`|String|ID of the quote.|Required if `contextId` isn't specified|65.0|
|`quoteLine​ItemId`|String|ID of the quote line item.|Required if `instanceKey` isn't specified|65.0|

