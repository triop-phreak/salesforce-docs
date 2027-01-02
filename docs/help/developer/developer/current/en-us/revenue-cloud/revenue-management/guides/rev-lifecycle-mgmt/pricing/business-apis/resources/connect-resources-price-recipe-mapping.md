---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54cf353fa1566cb90148b4de37cd44bdbb1b64c8ba8cc033f780b68fb039bf30
title: Pricing Recipe Mapping (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-price-recipe-mapping.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-price-recipe-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7207de6ef874b077ef0c4fd2501e16bc2c0b528635147dbdedec04b785a1cf51
products:
  - Revenue Cloud
---

# Pricing Recipe Mapping (POST)

Create a mapping between the pricing recipe and the Decision Tables. Post recipes with lookup tables or procedures.

## Resource


```nolang
/connect/core-pricing/recipe/mapping
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/recipe/mapping
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`pricing​RecipeLookUp​Table​Input​Representations`|[Pricing Recipe LookUp Table Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-pricing-recipe-look-up-table-input.md)[]|Input representation of the recipe mapping.|Required|60.0|
|`pricing​Recipe​Procedure​Input​Representation`|[Pricing Recipe Procedure Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-pricing-recipe-procedure-input.md)|Input representation of the procedure that’s used in the pricing recipe.|Required|60.0|
|`recipeId`|String|ID of the pricing recipe.|Required|60.0|

## Response Body for POST

[Pricing Recipe Post](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-pricing-recipe-post-output.md)

