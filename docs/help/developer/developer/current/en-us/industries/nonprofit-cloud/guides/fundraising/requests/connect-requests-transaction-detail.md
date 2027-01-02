---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82144f2dd75d1895d3526990aa2314e57423367602643bff5cde3cfa09952410
title: Transaction Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-transaction-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-transaction-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20ece7c7366f582579616b8684c35eccfcc44bec059084b93c6f99f456b4fcee
products:
  - Nonprofit
---

# Transaction Details Input

Input representation of the transaction details.

## JSON Example



```nolang
{
  "amount": 150.25,
  "receivedDate": "2024-07-06",
  "donorCoverAmount": 0.25,
  "transactionStatus": "Unpaid",
  "gatewayTransactionFee": 0.75,
  "processorTransactionFee": 0.45,
  "processorReference": "cls-1247586928747",
  "gatewayReference": "102656693ac3ca6e0cdafbfe89ab99",
  "lastGatewayResponseCode": "invalid_cvc",
  "lastGatewayErrorMessage": "The card's security code is invalid. Check the card's security code or use a different card.",
  "lastGatewayProcessedDateTime": "2023-07-06T21:57:51Z"
}
```

## Properties

| Name                           | Type   | Description                                                              | Required or Optional | Available Version |
| ------------------------------ | ------ | ------------------------------------------------------------------------ | -------------------- | ----------------- |
| `amount`                       | Double | Original amount of the gift transaction.                                 | Optional             | 60.0              |
| `donor​CoverAmount`            | Double | Amount that the donor added to their gift to cover fees.                 | Optional             | 60.0              |
| `gateway​Reference`            | String | Reference of the transaction to which the gateway is assigned.           | Optional             | 60.0              |
| `gateway​TransactionFee`       | Double | Transaction fees charged by the gateway.                                 | Optional             | 60.0              |
| `lastGateway​ErrorMessage`     | String | Most recent error message received by the gateway.                       | Optional             | 60.0              |
| `lastGatewayProcessedDateTime` | String | Last attempt made by the gateway.                                        | Optional             | 60.0              |
| `lastGateway​ResponseCode`     | String | Most recent response code that was received by the gateway.              | Optional             | 60.0              |
| `processor​Reference`          | String | Reference of the transaction to which the payment processor is assigned. | Optional             | 60.0              |
| `processor​TransactionFee`     | Double | Transaction fees charged by the processor.                               | Optional             | 60.0              |
| `received​Date`                | String | Date when the donor completed the gift transaction.                      | Optional             | 60.0              |
| `transaction​Status`           | String | Transaction status of the gift.                                          | Optional             | 60.0              |
