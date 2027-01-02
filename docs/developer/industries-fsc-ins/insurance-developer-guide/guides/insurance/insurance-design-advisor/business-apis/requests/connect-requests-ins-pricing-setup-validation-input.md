---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc0787f9625b78f4af20c4908702d89930f599dd88f629c047c313e05bada29f
title: Insurance Pricing Setup Validation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/requests/connect-requests-ins-pricing-setup-validation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-pricing-setup-validation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27fec411ea0f66dfc442bf5d3b0fff2ace40fc522ab4df9bbfc7e6ac3bc7c0ea
products:
  - Insurance
---

# Insurance Pricing Setup Validation Input

Input representation of the quote, transaction type, and products to validate for pricing setup configuration.

## JSON Example


```nolang
{
  "quoteId": "0Q0xx0000006iPnAAI",
  "productIds": ["01txx0000006iPnAAI", "01txx0000006iPmAAI"]
}
```

## Properties

Provide at least one of `quoteId`, `transactionType`, or `productIds` for meaningful validation. If none are provided, the API returns `isValid` as `true` with no errors.

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productIds`|String[]|List of Product2 record IDs to validate for product-level procedure plan configuration.|Optional|68.0|
|`quoteId`|String|Quote record ID. When provided, the quote’s transaction type and date context are used for quote-level validation.|Optional|68.0|
|`transactionType`|String|Transaction type developer name. Used for quote-level validation when `quoteId` isn’t provided, or to override the quote’s transaction type.|Optional|68.0|

