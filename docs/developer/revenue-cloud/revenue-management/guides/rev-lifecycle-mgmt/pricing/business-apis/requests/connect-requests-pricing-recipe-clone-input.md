---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05e762243f69ddaace9f783bfa0c9c93bfcea4028fc2a27cbc713a75292fd44f
title: Pricing Recipe Clone Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/requests/connect-requests-pricing-recipe-clone-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-pricing-recipe-clone-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0ced917929e4a48a00dee614a70d8780ec1662358241e11be02d65c3e529f52
products:
  - Revenue Cloud
---

# Pricing Recipe Clone Input

Input representation to clone a pricing recipe.

## JSON Example


```nolang

{
    "recordId" : "0ClxX0000004CxWACU",
    "newPricingRecipeApiName" : "Cloned_Recipe",
    "newPricingRecipeName" : "Cloned Recipe",
    "pricingUsageSubType" : "Loyalty"
}

```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`new​Pricing​Recipe​ApiName`|String|API name of the cloned pricing recipe.|Required|68.0|
|`new​Pricing​Recipe​Name`|String|Name for the cloned pricing recipe.|Required|68.0|
|`pricing​Usage​SubType`|String|Pricing usage subtype of the cloned pricing recipe. If unspecified, the value from the source pricing recipe is used.|Optional|68.0|
|`recordId`|String|ID of the source pricing recipe to clone.|Required|68.0|

