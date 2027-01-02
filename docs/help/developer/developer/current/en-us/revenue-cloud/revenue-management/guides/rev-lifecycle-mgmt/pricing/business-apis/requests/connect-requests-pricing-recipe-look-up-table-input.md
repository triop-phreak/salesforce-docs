---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1540bff39280d99d8ad880f52d28b9139d57eccf654342bcdb81d3953fc97295
title: Pricing Recipe LookUp Table Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/requests/connect-requests-pricing-recipe-look-up-table-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-pricing-recipe-look-up-table-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f72f64b2c127b9d6251563b393fc309d4cf05ebc5036595064f505c531662490
products:
  - Revenue Cloud
---

# Pricing Recipe LookUp Table Input

Input representation of the lookup tables for the setup page recipe.

## JSON Example


```nolang

    "pricingRecipeLookUpTableInputRepresentations": [
    {
      lookupId: “12Gxx0000005J9MEAU”, 
      pricingComponentType: “CustomDiscount”
  },
    {
      lookupId: “12Gxx0000005J9MEAU”, 
      pricingComponentType: “CustomDiscount”
  }
 ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`lookup​TableId`|String|ID of the decision table.|Optional|60.0|
|`pricing​Component​Type`|String|Pricing component types such as volume discount, custom discount, attribute-based discount, and bundle-based discount.|Optional|60.0|

