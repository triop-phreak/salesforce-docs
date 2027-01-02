---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f24baa47ff04502bf622df80f167af4557c19c17bedb45f80189083d7666f309
title: Service Request Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/requests/connect-requests-service-request-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-service-request-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a072b38cc020557ed38f01a2cb6b54832118ca12a54d95669e22f24b07cf764
products:
  - Industry Solutions
---

# Service Request Input

Input representation details such as product, business object, and request attributes required to create a service catalog request.

## JSON Example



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

## Properties

| Name                | Type                                                                     | Description                                                                              | Required or Optional | Available Version |
| ------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `attributes`        | Object                                                                   | Key-value attributes used to capture request-specific details for downstream processing. | Optional             | 63.0              |
| `businessObjectId`  | String                                                                   | Identifier of the business object record associated with the service request.            | Optional             | 63.0              |
| `context`           | Object                                                                   | Context payload that provides additional runtime details for request evaluation.         | Optional             | 63.0              |
| `createdFromRecord` | String                                                                   | Identifier of the originating record used to create this service request.                | Optional             | 66.0              |
| `productAttributes` | [Product Attribute Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-product-attribute-input.md)[] | List of product attribute selections and quantities included in the request.             | Optional             | 64.0              |
| `productId`         | String                                                                   | Identifier of the product for which the service request is created.                      | Required             | 63.0              |
