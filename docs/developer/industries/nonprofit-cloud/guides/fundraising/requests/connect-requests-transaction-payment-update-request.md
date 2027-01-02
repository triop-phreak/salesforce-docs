---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 951d8ffac149580a0175deb423bbeb58ebb865626e9990b48ee5051d135236c0
title: Transaction Payment Update Request Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-transaction-payment-update-request.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-transaction-payment-update-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7320db4085153df4dc2a846dcf174c46fe46d6ea7efcaa5c75e16edd32f4ff5
products:
  - Nonprofit
---

# Transaction Payment Update Request Input

Input representation of the details of the gateway and processor metadata to update the transaction payment. If you include any other standard or custom fields in the request body beyond the specified properties, an error is shown.

## JSON Example



```nolang
{
  "giftTransactionId": "6TR5500000WO1ZIxxE",
  "transactionStatus": "Unpaid",
  "processorReference": "string",
  "gatewayReference": "string",
  "lastGatewayResponseCode": "invalid_cvc",
  "lastGatewayErrorMessage": "The card's security code is invalid. Check the card's security code or use a different card.",
  "lastGatewayProcessedDateTime": "2023-07-06T21:57:51Z"
}
```

## Properties

| Name                             | Type   | Description                                                                       | Required or Optional | Available Version |
| -------------------------------- | ------ | --------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `gateway​Reference`              | String | Reference of the transaction to which the gateway is assigned.                    | Optional             | 60.0              |
| `gift​Transaction​Id`            | String | ID of the gift transaction record. This ID can also be passed as an `externalID`. | Required             | 60.0              |
| `lastGateway​Error​Message`      | String | Most recent error message received by the gateway.                                | Optional             | 60.0              |
| `lastGateway​Processed​DateTime` | String | Last attempt made by the gateway.                                                 | Optional             | 60.0              |
| `lastGateway​Response​Code`      | String | Most recent response code that was received by the gateway.                       | Optional             | 60.0              |
| `processor​Reference`            | String | Reference of the transaction to which the payment processor is assigned.          | Optional             | 60.0              |
| `transaction​Status`             | String | Gift status of the transaction.                                                   | Required             | 60.0              |

Example `externalID` format:



```nolang
{
  "externalId": {
    "fieldName": "<EXTERNAL_ID_FIELD_NAME>",
    "fieldValue": "<EXTERNAL_ID_FIELD_VALUE>"
  }
}
```
