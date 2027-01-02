---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b024f9396813658a56de1b206b8ed6b29ababb525dc307d1e9ae40531830eebc
title: Pricing Recipe Clone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-pricing-recipe-clone-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-recipe-clone-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cf5f437d491750eca177f53dc2bb463b4fbc5ca9d7f269641fc36c95b1edb70
products:
  - Revenue Cloud
---

# Pricing Recipe Clone

Output representation of the payload for the pricing recipe clone operation.

## JSON Example


```nolang

{
    "isSuccess" : true,
    "newPricingRecipeId" : "0ClxX0000004D1AACU",
    "newPricingRecipeName" : "Cloned Recipe"
}

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Pricing Recipe Clone Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-recipe-clone-error.md)|Details of the error encountered during the clone operation, if any.|Big, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the clone operation was successful (`true`) or not (`false`).|Big, 68.0|68.0|
|`new​Pricing​RecipeId`|String|ID of the cloned pricing recipe.|Big, 68.0|68.0|
|`new​Pricing​RecipeName`|String|Name of the cloned pricing recipe.|Big, 68.0|68.0|

