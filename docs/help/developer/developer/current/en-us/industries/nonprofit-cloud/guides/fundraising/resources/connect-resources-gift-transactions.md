---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 774a085ab115e25f4e3a3b0700c352e99b8a6a2a3ca0b4207737a52cc287a516
title: Gift Transactions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/resources/connect-resources-gift-transactions.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-gift-transactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd810f3bc9476fb7afefeda929dc605f4e432aa3120a7d3d29ac0dd0e46ad8be
products:
  - Nonprofit
---

# Gift Transactions

Get gift transactions associated with a gift commitment record.

## Resource



```nolang
/connect/fundraising/gift-commitments/${commitmentId}/gift-transactions
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/fundraising/gift-commitments/6gcxx000004WhULAA0/gift-transactions
```



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/fundraising/gift-commitments/6gcxx000004WhULAA0/gift-transactions?count=2&period=Recent&status=Canceled,Failed
```



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/fundraising/gift-commitments/6gcxx000004WhULAA0/gift-transactions?count=2&period=Past&fromDate=2023-02-11T13:05:23.000Z
```

## Available Version

59.0

## HTTP Methods

GET

## Query Parameters for GET

| Parameter Name | Type     | Description                                                                                                                                                                                                                              | Required or Optional | Available Version |
| -------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `count`        | Integer  | Number of gift transactions to be retrieved. <br/>You can get a maximum of 12 transactions in one request.<br/>By default, the API returns 12 transactions.                                                                              | Optional             | 59.0              |
| `fromDate`     | String   | Date (`yyyy-MM-dd'T'HH:mm:ss.SSSX`) from when you want to get the transactions. This field is not applicable if `period` is `Recent`.                                                                                                    | Optional             | 59.0              |
| `period`       | String   | Period for getting gift transactions. possible values are:<ul><li>`Future`</li><li>`Past`</li><li>`Recent`</li></ul>The default period is `Future`.                                                                                      | Optional             | 59.0              |
| `status`       | String[] | Comma-separated list of gift-transactions statuses. Possible values are:<ul><li>`Canceled`</li><li>`Failed`</li><li>`Fully Refunded`</li><li>`Paid`</li><li>`Unpaid`</li><li>`Written-Off`</li></ul><br/>The default status is `Unpaid`. | Optional             | 59.0              |

## Response Body for GET

[Gift Transactions Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-gift-transactions-output.md)
