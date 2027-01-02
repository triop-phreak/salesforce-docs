---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46cf0ff990bdbd4b3fdd10a96084b558f4776132f3eb3bbf3309aa4145d28060
title: Product Clause Generation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-insurance-clause-generation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-clause-generation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32a937f214fc0b5296eab8e6e52758fcbb207f455c430dbca9487880e49ed6c6
products:
  - Insurance
---

# Product Clause Generation Input

Input representation for generating product clauses.

## JSON Example


```nolang
{
  "quoteId": "0Q0xx0000000001AAA",
  "contextId": "0000000i18tq18g0025175944829641764efd423f7dc44b98dd1e829086efc59",
  "quoteLineItemIds": [
    "0QLxx0000000003CCC"
  ],
  "instanceKeys": [
    {
      "instanceKey": [ "Auto", "Liability" ]
    }
  ],
  "options": {
    "generateClausesAsync": true,
    "generateManualClauses": false,
    "saveContext": true
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextId`|String|ID of the context based on which the product clause is generated.|Required if `quoteId` isn't specified|65.0|
|`instanceKeys`|[Instance Key Input[]](connect-requests-instance-key-input.md)|List of instance keys.|Optional|65.0|
|`options`|[Clause Generation Options Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-clause-generation-options-input.md)|Options for clause generation.|Optional|65.0|
|`quoteId`|String|ID of the quote.|Required if `contextId` isn't specified|65.0|
|`quote​LineItem​Ids`|String[]|IDs of the quote line items.|Optional|65.0|

