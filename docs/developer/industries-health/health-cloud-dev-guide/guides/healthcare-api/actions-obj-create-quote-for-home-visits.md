---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f87ed225dbd1cd7a0cb377985bf069e1b87e74e4a077b48b04393339ce8f04c
title: Create Quote for Home Visits Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-create-quote-for-home-visits.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-create-quote-for-home-visits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 228a7476a86b04c7aaff1485b5347db7973bb6a7d409f9078f9b3be72ff2dcca
products:
  - Health
---

# Create Quote for Home Visits Action

Create a quote for patient home visits based on the specified visit details. 

This action is available in API version 63.0 and later.

## Special Access Rules

The Create Quote for Home Visits action is available when Home Health is enabled. This action is available to users that have access to `Home Health Quote` perm set.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/createQuoteForHomeVisits`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`quoteName`|String|Required<br/>The name of the quote to be created for a patient's home visits.|
|`priceBookId`|String|Required<br/>The ID of the price book to use to create the quote for a patient's home visits.|
|`accountId`|String|The person account ID of the patient for whom the quote is to be created.|
|`opportunityId`|String|The ID of the opportunity to use to create the quote for a patient's home visits.|
|`startDateTime`|DateTime|The date and time when the quote takes effect.|
|`endDateTime`|DateTime|The date and time after which the quote is no longer valid.|
|`workTypeIds`|List\<String>|The collection of IDs of work types that the quote is created for.|
|`visitCount`|Integer|The number of home visits that the quote is created for.|
|`isTravelInventoryIncluded`|Boolean|Indicates whether the travel and inventory associated with the home visit are included in the quote.|
|`resourceTravelDistance`|Double|The distance that a care resource has to travel to provide home healthcare to the patient.|
|`pricingPreference`|String|The attribute-based pricing preference that's used as an input in the PlaceQuote API for creating the quote.<br/>Possible values are:<br/><ul><li>_System_</li><li>_Force_</li><li>_Skip_.</li></ul><br/>The default value is _System_.|
|`currencyCode`|String|The currency code to be used in the quote.|
|`productPricingAttributeDetails`|List\<Object>|A collection of Apex `heathcloudext_productPricingAttributeDetails` records that contain the pricing attribute details for the products included in the quote.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`quoteId`|String|The ID of the quote record that was created for the patient's home visits.|
|`errorMessage`|String|The description of the error encountered while creating the quote.|
|`errorCode`|String|The code of the error encountered while creating the quote.|

## Example

**POST**

This sample request is for the Create Quote for Home Visits action.


```nolang

 {
  "inputs": [
    {
      "quoteName": "Quote For Charles",
      "priceBookId": "01sxx0000005qWXAAY",
      "accountId": "001xx000003GaC7AAK",
      "startDateTime": "2024-08-18T00:00:00.000Z",
      "endDateTime": "2024-08-25T00:00:00.000Z",
      "workTypeIds": [
        "08qxx0000004C92AAE"
      ],
      "visitCount": 2,
      "isTravelInventoryIncluded": false,
      "productPricingAttributeDetails": [
        {
          "productId": "08qxx0000004C92AAE",
          "unitCount": 1,
          "pricingAttributeList": [
            {
              "attributeDefinitionId": "dayBasedAttributeDefinitionId",
              "attributeValue": "Sunday"
            }
          ]
        }
      ]
    }
  ]
}
```

This sample response is for the Create Quote for Home Visits action.


```nolang

{
  "actionName": "createQuoteForHomeVisits",
  "isSuccess": true,
  "outputValues": {
    "quoteId": "0Q0XXXXXXXXXXXXXXX",
    "errorMessage": null,
    "errorCode": null
  }
}

```

