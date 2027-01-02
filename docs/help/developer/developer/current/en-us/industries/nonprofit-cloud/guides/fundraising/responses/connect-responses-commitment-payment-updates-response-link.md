---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3ae440897d0f012b19df43af10a2805a88779a7207ed3869f9b4facc367c39c
title: Commitment Payment Updates Response Link
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-commitment-payment-updates-response-link.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-commitment-payment-updates-response-link.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86feceb7620ada185f04a7f42c8df08d063eafd34acdd413fea9e01ce845a1ca
products:
  - Nonprofit
---

# Commitment Payment Updates Response Link

Output representation of the links to the response object for the commitment payment updates.

## Sample Response



```nolang
{
  "links": {
    "giftcommitment": {
      "href": "/services/data/vXX.X/sobjects/sObject/...",
      "id": "string"
    },
    "paymentinstrument": {
      "href": "/services/data/vXX.X/sobjects/sObject/...",
      "id": "string"
    }
  }
}
```

| Property Name        | Type                                             | Description                                    | Filter Group and Version | Available Version |
| -------------------- | ------------------------------------------------ | ---------------------------------------------- | ------------------------ | ----------------- |
| `gift​commitment`    | [Link Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-link-detail.md) | Link to the gift commitment response.          | Small, 60.0              | 60.0              |
| `payment​instrument` | [Link Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-link-detail.md) | Link to the first payment instrument response. | Small, 60.0              | 60.0              |
