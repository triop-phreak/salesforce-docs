---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c1d93174d9ad58548fa2d62842c769f998f6609c557ef8e3cb9c1ea6441d86b
title: Create Commitment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-create-commitment-input.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-create-commitment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e3339345b51da9315f1dbfe6273247377eec0d44c38cb3d3ca909a453c41050
products:
  - Nonprofit
---

# Create Commitment Input

Input representation of the request to create commitments.

## JSON Example



```nolang
{
  "processingOptions": {
    "donorOptions": {
      "defaultUpdateLogic": "update_all"
    },
    "disableGiftTransactionValidations": true,
    "disableGiftCommitmentValidations": true,
    "disableGiftCommitmentScheduleValidations": true
  },
  "commitments": [
    {
      "amount": 150.25,
      "type": "pledge",
      "currencyIsoCode": "USD",
      "transactionPeriod": "monthly",
      "transactionInterval": 3,
      "transactionDay": "5",
      "startDate": "2024-07-06",
      "endDate": "2024-07-06",
      "campaign": {
        "id": "701y0030d0zk6t06f4"
      },
      "outreachSourceCode": {
        "id": "0gx000d0d0d0FD",
        "sourceCode": "AnimalEmailCampaign2023"
      },
      "donor": {
        "donorType": "individual",
        "id": "0015500000WO1ZxxAL",
        "organizationName": "mini cat town",
        "firstName": "Daniel",
        "lastName": "Chavez",
        "phone": "510-432-9876",
        "email": "d.chavez.com",
        "address": [
          {
            "street": "123 Main Street",
            "city": "Oakland",
            "state": "CA",
            "postalCode": "94610",
            "country": "US"
          }
        ],
        "accountCustomFields": [
          {
            "fieldName": "string",
            "fieldValue": "string"
          }
        ]
      },
      "paymentInstrument": {
        "type": "Credit Card",
        "accountHolderName": "Daniel Chavez",
        "expiryMonth": "10",
        "expiryYear": "2026",
        "last4": "4321",
        "cardBrand": "Diner's Club",
        "bankName": "chase",
        "digitalWalletProvider": "EwalletProvider",
        "bankAccountHolderType": "primary",
        "bankAccountType": "checking",
        "bankAccountNumber": "123456",
        "bankCode": "HBUK",
        "gatewayName": "Gateway",
        "processorName": "Centpro",
        "processorPaymentReference": "string",
        "gatewayReference": "string"
      },
      "designations": [
        {
          "designationId": "0gd0030f0303024",
          "percent": 10
        }
      ],
      "firstTransaction": {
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
      },
      "giftCommitmentCustomFields": [
        {
          "fieldName": "string",
          "fieldValue": "string"
        }
      ],
      "giftCommitmentScheduleCustomFields": [
        {
          "fieldName": "string",
          "fieldValue": "string"
        }
      ],
      "giftTransactionCustomFields": [
        {
          "fieldName": "string",
          "fieldValue": "string"
        }
      ]
    }
  ]
}
```

## Properties

| Name                 | Type                                                                               | Description                                                                                      | Required or Optional | Available Version |
| -------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `commitments`        | [Create Commitment Request Input[]](connect-requests-create-commitment-request.md) | Details of the request to create the commitment. Limited to 100 commitments in a single request. | Required             | 60.0              |
| `processing​Options` | [Processing Options Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-processing-options-detail.md)  | Options for donor matching process and gift validation pausing.                                  | Optional             | 60.0              |
