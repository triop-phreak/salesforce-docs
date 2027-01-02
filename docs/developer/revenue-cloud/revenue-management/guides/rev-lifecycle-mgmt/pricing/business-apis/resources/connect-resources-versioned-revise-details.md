---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbe70875f0e45ac89abf4d96b27b65a080c7d71ee4cad68e1ba3c81bd61904b4
title: Pricing Versioned Revision Details (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-versioned-revise-details.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-versioned-revise-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3a709572196301ba383dc51a3543d7187c9d04e2eb6dd373429ea86386cef96
products:
  - Revenue Cloud
---

# Pricing Versioned Revision Details (POST)

Create revisions of a pricing request with versions for adjustment entities.

## Resource


```nolang
/connect/core-pricing/versioned-revise-details
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/versioned-revise-details
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**

This example shows the input for versioned revision details for attribute-based adjustment.


```nolang

{
        "entityName":"AttributeBasedAdjustment",
        "id":"entityId",
        "priceAdjustmentId":"priceAdjustmentScheduleId",
        "productId":"ProductId",
        "productSellingModelId":"PsmId",
        "adjustmentType":"AdjustmentType",
        "adjustmentValue":"AdjustmentValue(Numeric)"",
        "effectiveFrom":"EffectiveFrom date",
        "effectiveTo":"EffectiveTo Date",
        "additionalFieldsToValueMap":{
        "attributeBasedAdjRuleId":"AttributeBasedAdjRuleId"
}
}

```

This example shows the input for versioned revision details for bundle-based adjustment.


```nolang

 {
        "entityName": "BundleBasedAdjustment",
        "id": "entityId",
        "priceAdjustmentScheduleId": "priceAdjustmentScheduleId",
        "productId": "ProductId",
        "productSellingModelId": "PsmId",
        "adjustmentType": "AdjustmentType",
        "adjustmentValue": "AdjustmentValue(Numeric)",
        "effectiveFrom":"EffectiveFrom date",
        "effectiveTo":"EffectiveTo Date",
        "additionalFieldsToValueMap": {
          "rootBundleId": "RootBundleId",
          "parentProductId": "ParentProductId"
        }
 }


```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​Fields​ToValue​Map`|Map\<String, String>|Map containing the additional fields specific to the entity.|Optional|60.0|
|`adjustment​Type`|String|Adjustment type such as, percentage, amount, or override.|Required|60.0|
|`adjustment​Value`|String|Value for the adjustment.|Required|60.0|
|`effective​From`|String|Date from when the adjustment is effective.|Required|60.0|
|`effective​To`|String|Date until when the adjustment is effective.|Optional|60.0|
|`entity​Name`|String|Name of the entity such as AttributeBasedAdjustment entity or BundleBasedAdjustment entity.|Required|60.0|
|`id`|String|ID of the record.|Required|60.0|
|`price​Adjustment​ScheduleId`|String|ID of the price adjustment schedule record.|Required|60.0|
|`productId`|String|Product ID of the record.|Required|60.0|
|`product​Selling​ModelId`|String|Product selling model ID associated to the record.|Optional|60.0|

## Response Body for POST

[Pricing Versioned Revision Details](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-pricing-versioned-revise-details-output.md)

