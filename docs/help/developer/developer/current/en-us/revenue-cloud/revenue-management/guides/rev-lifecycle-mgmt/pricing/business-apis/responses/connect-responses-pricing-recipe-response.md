---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b86a0f40360807402d9331aa1dee874a75b2422860540c5ae9c60430bd371e1
title: Pricing Recipe Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-pricing-recipe-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-recipe-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aba6ba58162d44ead6e4b7f065ad90ee2303c130a278c501471e20a96a4d8453
products:
  - Revenue Cloud
---

# Pricing Recipe Response

Output representation of the pricing recipe.

## JSON Example


```nolang
{
  "recipes": [
    {
      "active": false,
      "createdBy": "autoproc@00dxx0000006gmjea2",
      "createdOn": "2023-07-15T13:12:38.000Z",
      "decisionTables": [
        {
          "id": "0lDxx00000000T3EAI",
          "isInternal": true,
          "pricingComponentType": "ListPrice"
        },
        {
          "id": "0lDxx00000000T4EAI",
          "isInternal": true,
          "pricingComponentType": "VolumeDiscount"
        },
        {
          "id": "0lDxx00000000HlEAI",
          "isInternal": false,
          "pricingComponentType": "CustomDiscount"
        }
      ],
      "developerName": "NGPDefaultRecipe",
      "id": "12Gxx0000005Ka4EAE",
      "name": "NGPDefaultRecipe",
      "procedureCreatedBy": "",
      "procedureCreatedOn": "2023-09-19T11:39:18.983Z",
      "procedureId": "",
      "procedureName": ""
    }],
  "success": true
}

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`recipes`|[Pricing Recipe Output Representation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-recipe-output.md)[]|Representation of the pricing recipe.|Small, 60.0|60.0|
|`success`|Boolean|Indicates if the request is successful (`true`) or not (`false`).|Small, 60.0|60.0|

