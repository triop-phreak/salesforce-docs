---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 309998b9e40cfd07526486bea7dc5d33a4aed28f3b12917b7f6e582fb2c2c58d
title: Create Gift Response Link
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-create-gift-response-link.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-create-gift-response-link.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7dbbaf4db5ee35db6d7f13164156c2aa1ce99921a356713272fe751c8c1e4871
products:
  - Nonprofit
---

# Create Gift Response Link

Output representation of the links to the response object.

## Sample Response



```nolang
{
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
```

| Property Name                  | Type                                             | Description                                | Filter Group and Version | Available Version |
| ------------------------------ | ------------------------------------------------ | ------------------------------------------ | ------------------------ | ----------------- |
| `account`                      | [Link Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-link-detail.md) | Link to the donor account.                 | Small, 60.0              | 60.0              |
| `account​contact​relationship` | [Link Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-link-detail.md) | Link to the Account Contact Relationship   | Small, 68.0              | 68.0              |
| `gift​commitment`              | [Link Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-link-detail.md) | Link to the gift commitment response.      | Small, 60.0              | 60.0              |
| `gift​transaction`             | [Link Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-link-detail.md) | Link to the gift transaction response.     | Small, 60.0              | 60.0              |
| `gifttransaction​designation`  | [Link Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-link-detail.md) | Link to the gift transaction designations. | Small, 60.0              | 60.0              |
| `household​account`            | [Link Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-link-detail.md) | Link to the household Account              | Small, 68.0              | 68.0              |
| `party​relationship​group`     | [Link Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-link-detail.md) | Link to the Party Relationship Group       | Small, 68.0              | 68.0              |
| `payment​instrument`           | [Link Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-link-detail.md) | Link to the payment instrument response.   | Small, 60.0              | 60.0              |
