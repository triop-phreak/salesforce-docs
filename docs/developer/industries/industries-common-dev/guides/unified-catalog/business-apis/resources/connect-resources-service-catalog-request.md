---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a151592c55bf685ae53e79ca1c676022e9032e586f7f1c325eee7be774a0550
title: Service Catalog Request (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/resources/connect-resources-service-catalog-request.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-service-catalog-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2360e62a9521fa2729d2bc016650a9c38620d3c9d4a1bff46d31b3f1422047a0
products:
  - Industry Solutions
---

# Service Catalog Request (POST)

Create a service catalog request for a specified product and business context.

## Resource



```nolang
/connect/service-automation/service-request/service-catalog-request
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/service-automation/service-request/service-catalog-request
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "attributes": {
    "priority": "High",
    "requestedBy": "agent@example.com"
  },
  "businessObjectId": "500xx00000123AB",
  "context": {
    "channel": "Web",
    "region": "NA"
  },
  "createdFromRecord": "500xx0000009XYZ",
  "productAttributes": [
    {
      "id": "a1Bxx0000001ABC",
      "quantity": 1
    }
  ],
  "productId": "01txx0000009DEF"
}
```

### Properties

| Name                | Type                                                                                 | Description                                                                              | Required or Optional | Available Version |
| ------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `attributes`        | Object                                                                               | Key-value attributes used to capture request-specific details for downstream processing. | Optional             | 63.0              |
| `businessObjectId`  | String                                                                               | Identifier of the business object record associated with the service request.            | Optional             | 63.0              |
| `context`           | Object                                                                               | Context payload that provides additional runtime details for request evaluation.         | Optional             | 63.0              |
| `createdFromRecord` | String                                                                               | Identifier of the originating record used to create this service request.                | Optional             | 66.0              |
| `productAttributes` | [Product Attribute Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-product-attribute-input.md)[] | List of product attribute selections and quantities included in the request.             | Optional             | 64.0              |
| `productId`         | String                                                                               | Identifier of the product for which the service request is created.                      | Required             | 63.0              |

## Response Body for POST

[Service Request Response](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-service-request-output.md)
