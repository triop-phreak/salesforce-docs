---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28cdf237d369aa6a9b4c87139f9b5ccccbc666070c800d2d049e73cec84f09b7
title: Create Gift
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-create-gift-output.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-create-gift-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b042e771e0c48f7f3c345373bd34ce9a554cd94af14b939ca7e1028d8bff150
products:
  - Nonprofit
---

# Create Gift

Output representation of the details of the created gift transaction response.

## Sample Response



```nolang
{
  "successes": 0,
  "failures": 0,
  "notProcessed": 0,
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

| Property Name  | Type                                                                               | Description                                       | Filter Group and Version | Available Version |
| -------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------- | ------------------------ | ----------------- |
| `details`      | [Create Gift Response Details[]](connect-responses-create-gift-response-detail.md) | Contains the details of the gift response.        | Small, 60.0              | 60.0              |
| `failures`     | Integer                                                                            | Number of transactions that failed to be created. | Small, 60.0              | 60.0              |
| `notProcessed` | Integer                                                                            | Number of transactions that weren't processed.    | Small, 60.0              | 60.0              |
| `successes`    | Integer                                                                            | Number of transactions that were created.         | Small, 60.0              | 60.0              |
