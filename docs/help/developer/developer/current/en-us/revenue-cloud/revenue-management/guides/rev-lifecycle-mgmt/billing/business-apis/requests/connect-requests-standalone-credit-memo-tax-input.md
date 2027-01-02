---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11b31aefb0588d5abf3050c67075650590775ebe7a541aa1c4b64a499b11f2b5
title: Standalone Credit Memo Tax Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-standalone-credit-memo-tax-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-standalone-credit-memo-tax-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9323778035ac257037c1a44e2eb89ff4fc3c9c1e2de3e3a303bb54e372b9dec2
products:
  - Revenue Cloud
---

# Standalone Credit Memo Tax Input

Input representation of the details of the tax request.

## JSON Example


```nolang
[
  {
    "taxAmount": 200,
    "taxName": "Federal Tax",
    "taxRate": 1
  },
  {
    "taxAmount": 500,
    "taxName": "State Tax",
    "taxRate": 1
  }
]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`taxAmount`|Double|Amount of tax to be applied.|Required|62.0|
|`taxCode`|String|Tax code to be used to create the tax line.|Optional|62.0|
|`taxName`|String|Name of tax to be applied.|Optional|62.0|
|`taxRate`|Double|Tax rate to be used to create the tax line.|Optional|62.0|

