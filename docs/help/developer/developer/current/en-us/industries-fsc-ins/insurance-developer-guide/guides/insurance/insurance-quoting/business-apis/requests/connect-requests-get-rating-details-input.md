---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52a17f834ca8e6d5d6b85d2634708d73ffe3354389e9babdf559364682fd03f0
title: Product Rating Request Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-get-rating-details-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-get-rating-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e3865031a725a8c63a9c0afd15f7f238a57cf1f5e22771120019e640b046104
products:
  - Insurance
---

# Product Rating Request Input

Input representation for getting rating input from product IDs.

## JSON Example


```nolang
{
  "productIds": [
    "01txx0000006i3DAAQ"
  ],
  "salesTransactionTypeId": "0YWxx000000001GAAQ",
  "transactionType": "Auto",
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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|Map\<String, Object>|Additional fields to generate rating input.|Optional|66.0|
|`effectiveDate`|Date|Date that's used to find the active pricing procedure for pricing. The default value is the current date.|Optional|66.0|
|`productIds`|String[]|IDs of the products for which you want to generate rating input.|Required|66.0|
|`ratingDate`|Date|Date that's used to calculate rating.|Optional|66.0|
|`ratingOptions`|[Rating Options Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-rating-options-input.md)|Options to control rating behavior.|Optional|66.0|
|`rootProduct​Codes`|String[]|Root product codes that are used to create rating inputs.|Optional|66.0|
|`salesTransaction​TypeId`|String|ID of the sales transaction type for which you want to generate rating request payload.|Optional|66.0|
|`transaction​Type`|String|Name of the transaction processing type.|Optional|66.0|

