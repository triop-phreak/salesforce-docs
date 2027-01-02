---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86d5c1e803717a61fdbd76994555418de0f56e1d87142c11a37a7e63ce137989
title: Pricing Versioned Revision Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/requests/connect-requests-pricing-versioning-revise-details-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-pricing-versioning-revise-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc7666371e23be974ffbada72bb66b9a2368b6469873045cab17de2f6a5aa52f
products:
  - Revenue Cloud
---

# Pricing Versioned Revision Details Input

Input representation of the versioned revision details.

## JSON Example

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

## Properties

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

