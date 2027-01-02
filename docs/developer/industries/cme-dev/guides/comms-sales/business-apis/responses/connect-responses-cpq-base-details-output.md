---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 170844c06b18f5f1bdc191f73047d864632d4434065f436100c556d729639670
title: CPQ Base Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-cpq-base-details-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-cpq-base-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d13f2de6a88c04aa1c1658ddbbd7e6bc264f9913c0b0903bf7c0028e46caecdc
products:
  - Industry Solutions
---

# CPQ Base Details

Output representation of the catalog, category, or product details based on the request.

## JSON Example

This example shows the sample catalog details.


```nolang
{
  "result": {
    "name": "Printer",
    "productCode": "PRN001",
    "prices": [{
      "price": 199.0,
      "currencyIsoCode": "USD",
      "priceBookEntryId": "...",
      "pricingModel": {
        "id": "...",
        "name": "One Time",
        "pricingModelType": "OneTime"
      }
    }]
  },
  "apiStatus": {
    "statusCode": "FetchedDetailsSuccessfully"
  }
}
```

This example shows the sample category details.


```nolang
{
  "apiStatus": {
    "messages": [
      
    ],
    "statusCode": "FetchedDetailsSuccessfully"
  },
  "correlationId": "f9fb90de-36aa-44a1-9961-a9ef5fc0cad8",
  "result": {
    "catalogId": "0ZSxx0000000001GAA",
    "childCategories": [
      
    ],
    "description": "Category for Samsung phones",
    "id": "0ZGxx000000004rGAA",
    "name": "Samsung",
    "isNavigational": true,
    "sortOrder": 2
  }
}
```

This example shows the sample product details.


```nolang
{
  "apiStatus": {
    "messages": [
      
    ],
    "statusCode": "FetchedDetailsSuccessfully"
  },
  "correlationId": "822a8941-7412-4883-bb80-e488f908471e",
  "result": {
    "additionalFields": {
        "CustomField1__c": "TextValue",
        "CustomField2__c": "10",
        "StandardField1": "false"
    },
    "attributeCategories": [
      
    ],
    "attributes": [
      
    ],
    "catalogs": [
      
    ],
    "childProducts": [
      
    ],
    "id": "01txx0000006i2WAAQ",
    "isActive": true,
    "isAssetizable": true,
    "isSoldOnlyWithOtherProds": false,
    "name": "iPhone15",
    "nodeType": "simpleProduct",
    "prices": [
      
    ],
    "productClassification": {
      
    },
    "productCode": "iPhone15",
    "productComponentGroups": [
      
    ],
    "productSellingModelOptions": [
      {
        "id": "0iOxx0000000003EAA",
        "productId": "01txx0000006i2WAAQ",
        "productSellingModel": {
          "id": "0jPxx0000000001EAA",
          "name": "OneTime",
          "sellingModelType": "OneTime",
          "status": "Active"
        },
        "productSellingModelId": "0jPxx0000000001EAA"
      },
      {
        "id": "0iOxx0000000004EAA",
        "productId": "01txx0000006i2WAAQ",
        "productSellingModel": {
          "id": "0jPxx0000000002EAA",
          "name": "Monthly",
          "pricingTerm": 1,
          "pricingTermUnit": "Months",
          "sellingModelType": "TermDefined",
          "status": "Active"
        },
        "productSellingModelId": "0jPxx0000000002EAA"
      }
    ],
    "productSpecificationType": {
      "name": "ProdSpecRecType1",
      "productSpecificationRecordType": {
        
      }
    }
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`api​Status`|[API Status](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-api-status-output.md)|Status of the API request.|Small, 60.0|60.0|
|`context​Id`|String|ID of the context.|Small, 60.0|60.0|
|`correlation​Id`|String|Unique identifier of the request.|Small, 60.0|60.0|
|`result`|Any response body|Result that contains the details of catalogs, categories, or products as per the requested resource.|Small, 60.0|60.0|
|`user​Context`|[User Context](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-user-context-output.md)|User context details. For example, account ID or contact ID.|Small, 60.0|60.0|

