---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a821dd4376edcfcb20579544b2dae58b7c8b68372101e7988fb2b93f053925e1
title: PBE Derived Pricing (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-pbe-source-pricing-derived-product.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-pbe-source-pricing-derived-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f45efb3753062e12c098a822b819e9d7be37964876a67f8c76b6ae9e42250c60
products:
  - Revenue Cloud
---

# PBE Derived Pricing (POST)

Get the source product for the Price Book Entry (PBE) derived pricing.

## Resource


```nolang
/connect/core-pricing/pbeDerivedPricingSourceProduct
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/pbeDerivedPricingSourceProduct
```

## Available Version

61.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
"productId":"01txx0000006i2SAAQ",
"pricebookEntryId":"01uxx0000008yYcAAI",
"effectiveFrom":"2020-01-01T22:53:20.000Z",
"effectiveTo":"2021-01-01T22:53:20.000Z"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`effective​From`|String|Date from when the price book entry is effective.|Required|61.0|
|`effective​To`|String|Date until when the price book entry is effective.|Required|61.0|
|`pricebook​EntryId`|String|ID of the price book entry.|Required|61.0|
|`product​Id`|String|ID of the price book.|Required|61.0|

## Response Body for POST

[PBE Derived Pricing](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-p-b-e-derived-pricing-out-put.md)

