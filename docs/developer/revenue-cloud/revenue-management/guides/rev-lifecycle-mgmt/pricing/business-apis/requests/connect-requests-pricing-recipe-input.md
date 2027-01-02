---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be6968273eb7e9ad589c76797862429174507f7c61adfd203732bd63c78e0b45
title: Pricing Recipe Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/requests/connect-requests-pricing-recipe-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-pricing-recipe-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1161965167891d04d18a810cbd52ddb56082939f18adf6ea6b2a72d0b61e3204
products:
  - Revenue Cloud
---

# Pricing Recipe Input

Input representation to set up a pricing recipe page.

## JSON Example


```nolang

{
    "recipeId" : "12Gxx0000005J9MEAU",
    "pricingRecipeLookUpTableInputRepresentations": [
    {
      lookupId: “12Gxx0000005J9MEAU”, 
      pricingComponentType: “CustomDiscount”
  },
    {
      lookupId: “12Gxx0000005J9MEAU”, 
      pricingComponentType: “CustomDiscount”
  }
 ],
    "pricingRecipeProcedureInputRepresentation" : {
    "procedureId" : "9QLxx0000004C92GAE"
}
}

```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`pricing​RecipeLookUp​Table​Input​Representations`|[Pricing Recipe LookUp Table Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-pricing-recipe-look-up-table-input.md)[]|Input representation of the recipe mapping.|Required|60.0|
|`pricing​Recipe​Procedure​Input​Representation`|[Pricing Recipe Procedure Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-pricing-recipe-procedure-input.md)|Input representation of the procedure that’s used in the pricing recipe.|Required|60.0|
|`recipeId`|String|ID of the pricing recipe.|Required|60.0|

