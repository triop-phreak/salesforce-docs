---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d69edacdc373294983fc1b402091f029602b8ec265e9e7df1124974aceaf0768
title: PBE Derived Pricing Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/requests/connect-requests-p-b-e-derived-pricing-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-p-b-e-derived-pricing-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92513edae883bc9dad522e93aef819db211a4f7243db0aa868156a45ec95172f
products:
  - Revenue Cloud
---

# PBE Derived Pricing Input

Input representation of the request to get the source product for the Price Book Entry (PBE) derived pricing.

## JSON Example


```nolang
{
"productId":"01txx0000006i2SAAQ",
"pricebookEntryId":"01uxx0000008yYcAAI",
"effectiveFrom":"2020-01-01T22:53:20.000Z",
"effectiveTo":"2021-01-01T22:53:20.000Z"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`effective​From`|String|Date from when the price book entry is effective.|Required|61.0|
|`effective​To`|String|Date until when the price book entry is effective.|Required|61.0|
|`pricebook​EntryId`|String|ID of the price book entry.|Required|61.0|
|`product​Id`|String|ID of the price book.|Required|61.0|

