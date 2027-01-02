---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c22531e6ec37b7e679a88256c91f081fcdd3fc46aa9ae62b0c128a7d9ef04526
title: Create Gift Response Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-create-gift-response-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-create-gift-response-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1d40cedb4d94628f58f2c2fd858ce348295c3e749baa56297c99c3e6d54bb5e
products:
  - Nonprofit
---

# Create Gift Response Details

Output representation of the request details to create the gift.

## Sample Response



```nolang
{
  "details": [
    {
      "success": true,
      "errors": [
        {
          "field": "string",
          "message": "string"
        }
      ],
      "links": {
        "account": {
          "href": "/services/data/vXX.X/sobjects/sObject/...",
          "id": "string"
        },
        "gifttransaction": {
          "href": "/services/data/vXX.X/sobjects/sObject/...",
          "id": "string"
        },
        "giftcommitment": {
          "href": "/services/data/vXX.X/sobjects/sObject/...",
          "id": "string"
        },
        "paymentinstrument": {
          "href": "/services/data/vXX.X/sobjects/sObject/...",
          "id": "string"
        },
        "gifttransactiondesignation": [
          {
            "href": "/services/data/vXX.X/sobjects/sObject/...",
            "id": "string"
          }
        ],
        "campaign": {
          "href": "/services/data/vXX.X/sobjects/sObject/...",
          "id": "string"
        },
        "outreachsourcecode": {
          "href": "/services/data/vXX.X/sobjects/sObject/...",
          "id": "string"
        },
        "accountcontactrelationship": {
          "href": "/services/data/vXX.X/sobjects/sObject/...",
          "id": "string"
        },
        "householdaccount": {
          "href": "/services/data/vXX.X/sobjects/sObject/...",
          "id": "string"
        },
        "partyrelationshipgroup": {
          "href": "/services/data/vXX.X/sobjects/sObject/...",
          "id": "string"
        }
      }
    }
  ]
}
```

| Property Name | Type                                                                        | Description                                                                         | Filter Group and Version | Available Version |
| ------------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `errors`      | [Error Details[]](connect-responses-error-detail.md)                        | Details of the error if the request failed to process.                              | Small, 60.0              | 60.0              |
| `links`       | [Create Gift Response Link](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-create-gift-response-link.md) | Links to the response object.                                                       | Small, 60.0              | 60.0              |
| `success`     | Boolean                                                                     | Indicates whether the request was processed successfully (`true`) or not (`false`). | Small, 60.0              | 60.0              |
