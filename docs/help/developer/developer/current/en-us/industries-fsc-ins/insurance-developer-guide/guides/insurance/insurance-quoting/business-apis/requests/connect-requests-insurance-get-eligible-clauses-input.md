---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0af5c286dc48f5cf09668e498948e26d2936bf2573d640dbcb01b4d0bd24e2e5
title: Insurance Get Eligible Clauses Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-insurance-get-eligible-clauses-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-get-eligible-clauses-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c00bea290451d1174ee4a79a03bb8433e2c1831f393e17e7310426ac7a79d2f0
products:
  - Insurance
---

# Insurance Get Eligible Clauses Input

Input representation for get eligible insurance product clauses.

## JSON Example


```nolang
{
  "contextId": "0000000i18tq18g0025175944829641764efd423f7dc44b98dd1e829086efc59",
  "instanceKey": [
    "a3Nxx000000CmikEAC"
  ],
  "quoteId": "0Q0xx000000Dm3jCAC",
  "quoteLineItemId": "0QLxx000000E5d1OAC"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextId`|String|ID of context.|Required if `quoteId` isn't specified|65.0|
|`instanceKey`|String[]|List of product instance IDs from the root product to the target quote line item.|Required if `quoteLineItemId` isn't specified|65.0|
|`quoteId`|String|ID of the quote.|Required if `contextId` isn't specified|65.0|
|`quoteLine​ItemId`|String|ID of the quote line item.|Required if `instanceKey` isn't specified|65.0|

