---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23d2575e5092cc4b3d06c7f8274f663ab3acf3047b6ff29158f1553f6450e545
title: Commitment Payment Updates Request Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-commitment-payment-updates-request.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-commitment-payment-updates-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a98c7bd358e4757192ec6a362b6e42222f90e7c80609d67ba26b0b289caefd73
products:
  - Nonprofit
---

# Commitment Payment Updates Request Input

Input representation of the details of the gift commitment and payment instrument.

## JSON Example

**note:** You can pass the campaign, donor, and designation IDs in an `externalId` object containing `fieldName` and `fieldValue`.



```nolang
{
  "giftCommitmentId": "6TR5500000WO1ZIFGE",
  "paymentInstrument": {
    "type": "Venmo",
    "accountHolderName": "Daniel Chavez",
    "expiryMonth": "10",
    "expiryYear": "2026",
    "last4": "4321",
    "cardBrand": "visa",
    "bankName": "chase",
    "digitalWalletProvider": "Diner's Club",
    "bankAccountHolderType": "primary",
    "bankAccountType": "checking",
    "bankAccountNumber": "123456",
    "bankCode": "HBUK",
    "gatewayName": "Gateway",
    "processorName": "Centpro",
    "processorPaymentReference": "string",
    "gatewayReference": "string"
  }
}
```

## Properties

| Name                 | Type                                                                              | Description                                                                                             | Required or Optional | Available Version |
| -------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `gift​CommitmentId`  | String                                                                            | ID of the gift commitment record for the payment update. This ID can also be passed as an `externalID`. | Required             | 60.0              |
| `payment​Instrument` | [Payment Instrument Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-payment-instrument-detail.md) | Contains details about the payment instrument.                                                          | Required             | 60.0              |

Example `externalID` format:



```nolang
{
  "externalId": {
    "fieldName": "<EXTERNAL_ID_FIELD_NAME>",
    "fieldValue": "<EXTERNAL_ID_FIELD_VALUE>"
  }
}
```
