---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e08cb2c299d04aacb4cfd876fc9251fa14e773fe05078c9136d903dab09f2756
title: Pricing Recipe Clone (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-clone-pricing-recipe.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-clone-pricing-recipe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54c1f24d58c9928c9ab469c5f340aff4b5b8c35880784ed342116aac8617cca5
products:
  - Revenue Cloud
---

# Pricing Recipe Clone (POST)

Clone a pricing recipe with all its associated pricing recipe table mappings.

## Resource


```nolang
/connect/core-pricing/revenue/pricing-recipe/clone
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/revenue/pricing-recipe/clone
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang

{
    "recordId" : "0ClxX0000004CxWACU",
    "newPricingRecipeApiName" : "Cloned_Recipe",
    "newPricingRecipeName" : "Cloned Recipe",
    "pricingUsageSubType" : "Loyalty"
}

```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`new​Pricing​Recipe​ApiName`|String|API name of the cloned pricing recipe.|Required|68.0|
|`new​Pricing​Recipe​Name`|String|Name for the cloned pricing recipe.|Required|68.0|
|`pricing​Usage​SubType`|String|Pricing usage subtype of the cloned pricing recipe. If unspecified, the value from the source pricing recipe is used.|Optional|68.0|
|`recordId`|String|ID of the source pricing recipe to clone.|Required|68.0|

## Response Body for POST

[Pricing Recipe Clone](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-pricing-recipe-clone-output.md)

