---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87b3b1e31f42264fff735c8caa71e8ee390ab9fcf56e8776612b68a21be88938
title: TMFTMForumCreateProductOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF622/IP/TMFTMForumCreateProductOrder.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumCreateProductOrder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e35394ee37bd156a97128a177045327149b3bbad222a5c0713732615437a6c4
products:
  - Communications
---
# TMFTMForumCreateProductOrder

This IP is used to invoke the TMF API to create a product order.

## Input JSON

```@json
{
    "@type": "ProductOrder",
    "category": "B2C product order",
    "channel": [
        {
            "id": "1",
            "name": "Online chanel",
            "role": "Used channel for order capture"
        }
    ],
    "description": "Product Order illustration sample",
    "externalId": "PO-456",
    "note": [
        {
            "author": "Jean Pontus",
            "date": "2019-04-30T08:13:59.509Z",
            "id": "1",
            "text": "This is a TMF product order illustration"
        }
    ],
    "priority": "1",
    "productOrderItem": [
        {
            "@type": "ProductOrderItem",
            "action": "add",
            "id": "205ccd31-5934-766e-848f-0bff644e6338",
            "quantity": 1
        }
    ],
    "relatedParty": [
        {
            "@referredType": "account",
            "@type": "RelatedParty",
            "href": "https://host:port/partyManagement/v4/individual/456-dd-df45",
            "id": "CD451791",
            "name": "Test Sh1",
            "role": ""
        }
    ],
    "requestedCompletionDate": "2019-05-02T08:13:59.506Z",
    "requestedStartDate": "2019-05-03T08:13:59.506Z"
}
```

## Output JSON

```@json
{
  "productOrderItem": [
    {
      "product": {
        "productCharacteristics": [
          {
            "valueType": "Picklist",
            "name": "VEPC_ATTR_CPE_DELIVERY_OPTION"
          },
          {
            "valueType": "Picklist",
            "name": "VEPC_ATTR_CPE_ROLE"
          },
          {
            "valueType": "Text",
            "name": "VEPC_ATTR_CONTACT_FIRST_NAME"
          },
          {
            "valueType": "Text",
            "name": "VEPC_ATTR_CONTACT_FIRST_NAME"
          }
        ]
      },
      "quantity": 1,
      "id": "205ccd31-5934-766e-848f-0bff644e6338",
      "action": "Add",
      "@type": "ProductOrderItem"
    }
  ],
  "relatedParty": [
    {
      "name": "Test Sh1",
      "id": "CD451791",
      "href": "/services/apexrest/%vlocity_namespace%/tmforum/productopenapi/v1/Account/0014x00000KlmAgAAJ",
      "@type": "RelatedParty"
    }
  ],
  "orderDate": "2023-05-04T05:19:17.000+0000",
  "state": "Activated",
  "requestedStartDate": "2019-05-03T00:00:00.000+0000",
  "requestedCompletionDate": "2019-05-02T00:00:00.000+0000",
  "note": "id:1;date:2019-04-30T08:13:59.509Z;text:This is a TMF product order illustration",
  "id": "00005503",
  "href": "/services/apexrest/%vlocity_namespace%/tmforum/productopenapi/v1/Order/8014x000000oJNOAA2",
  "externalId": "PO-456",
  "description": "Product Order illustration sample",
  "channel": "Online chanel"
}
```

## Usage

This IP calls the [TMFOpenAPIProductOrderService.postProductOrder](https://developer.salesforce.com/docs/industries/communications/apex/TMFOpenAPIProductOrderService.md) Apex method and the following Data Raptors:

- [TMFTMForumTransformProductOrderRequest](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumTransformProductOrderRequest.md)
- [TMFTMForumGetProductOrderOutputTransform](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumGetProductOrderOutputTransform.md)
