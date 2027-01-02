---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb46ec6f9bc4469e7df72f31381268394ee3b5b3a0e8b342a08ade34972a92c8
title: Product Rating Details Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-get-rating-details-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-get-rating-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b21e2834723f7986de9f86f4d88300bd3a90f7dccfcc973411cf60007e2a25f0
products:
  - Insurance
---

# Product Rating Details Response

Output representation that contains the constructed rating request payload.

## JSON Example


```nolang
{
  "salesTransactionTypeId": "0YWxx000000001GAAQ",
  "transactionType": "NewBusiness",
  "ratingInputs": [
    {
      "instanceKeys": [
        "autoSilver",
        "auto",
        "comprehensive"
      ],
      "productCode": "comprehensive",
      "attributes": {
        "NumberOfDays": "",
        "Deductible": "100",
        "BodilyInjuryPerPersonLimit": "",
        "PropertyDamagePerAccidentLimit": "",
        "Limit": "1000",
        "BodilyInjuryPerAccidentLimit": ""
      },
      "additionalFields": {}
    }
  ],
  "ratingOptions": {
    "executeConfigurationRules": true,
    "executePricing": true,
    "returnContextJSON": false,
    "returnProductDetails": false
  },
  "effectiveDate": "2025-01-01T00:00:00.000Z",
  "ratingDate": "2025-01-01T00:00:00.000Z",
  "additionalFields": {
    "customField1": "value1"
  },
  "rootProductCodes": [
    "AUTO_POLICY"
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additionalFields`|Map\<String, Object>|Additional custom fields that are used to generate rating request payload.|Big, 66.0|66.0|
|`effectiveDate`|Date|Date that's used to find the active pricing procedure for pricing. The default value is the current date.|Big, 66.0|66.0|
|`ratingDate`|Date|Date that's used to calculate rating.|Big, 66.0|66.0|
|`ratingInputs`|[Rating Input Node Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-rating-input-node-output.md)[]|List of the rating input nodes in the hierarchical structure that contains the attribute values of each context node.|Big, 66.0|66.0|
|`ratingOptions`|[Rating Options](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-rating-options-output.md)|Rating options that are used to control the rating behavior for the Insurance Product Rating API.|Big, 66.0|66.0|
|`rootProductCodes`|String[]|Root product codes that the products belong to for which the rating request payload is created.|Big, 66.0|66.0|
|`salesTransaction​TypeId`|String|ID of the sales transaction type.|Big, 66.0|66.0|
|`transactionType`|String|Name of the transaction processing type.|Big, 66.0|66.0|

