---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf1a380d065742715f7f4636f061115a3a5d51d38c245e9b08e066dc078db3d9
title: Transaction Payment Updates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-transaction-payment-updates-output.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-transaction-payment-updates-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4818e3edabcec03ab39f0d286ac3836bd1186463e539fb9c7278826e8bb52f90
products:
  - Nonprofit
---

# Transaction Payment Updates

Output representation of the transaction payment updates.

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
        "gifttransaction": {
          "href": "/services/data/vXX.X/sobjects/sObject/...",
          "id": "string"
        }
      }
    }
  ]
}
```

| Property Name  | Type                                                                                               | Description                                         | Filter Group and Version | Available Version |
| -------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ------------------------ | ----------------- |
| `details`      | [Transaction Payment Updates Response[]](connect-responses-transaction-payment-updates-respons.md) | Payment update response of the transaction.         | Small, 60.0              | 60.0              |
| `failures`     | Integer                                                                                            | Number of gift transactions that failed to update.  | Small, 60.0              | 60.0              |
| `notProcessed` | Integer                                                                                            | Number of gift transactions that weren't processed. | Small, 60.0              | 60.0              |
| `successes`    | Integer                                                                                            | Number of gift transactions that were updated.      | Small, 60.0              | 60.0              |
