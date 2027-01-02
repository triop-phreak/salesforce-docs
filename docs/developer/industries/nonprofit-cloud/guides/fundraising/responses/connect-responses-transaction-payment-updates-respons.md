---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 721cf4202e6d6e26423612d6e71e8f1045571dd243b87918d9c809cc86d140af
title: Transaction Payment Updates Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-transaction-payment-updates-respons.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-transaction-payment-updates-respons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c994556b2e9ccd1da82d27610262247c9ee5512d8d64b7b9994b7c6d95b4aae0
products:
  - Nonprofit
---

# Transaction Payment Updates Response

Output representation of the updates for the transaction payment.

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
        "gifttransaction": {
          "href": "/services/data/vXX.X/sobjects/sObject/...",
          "id": "string"
        }
      }
    }
  ]
}
```

| Property Name | Type                                                                                                        | Description                                                                       | Filter Group and Version | Available Version |
| ------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `errors`      | [Error Details[]](connect-responses-error-detail.md)                                                        | Error message if a process failed.                                                | Small, 60.0              | 60.0              |
| `links`       | [Transaction Payment Updates Response Link](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-transaction-payment-updates-response-link.md) | Links to the response object.                                                     | Small, 60.0              | 60.0              |
| `success`     | Boolean                                                                                                     | Indicates whether a request was processed successfully (`true`) or not (`false`). | Small, 60.0              | 60.0              |
