---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecef45eee2900163a75615cbb603eadc0d754353bc385323534f512fe5f7e627
title: Commitments (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/resources/connect-resources-commitments-post.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-commitments-post.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcf4201213a88b2a62f2dbc76aba671371563a84aea0a0388494c8aa1c66ac3a
products:
  - Nonprofit
---

# Commitments (POST)

Create recurring gift commitments and schedules, along with associated new or matched donor. Customize fields for donor accounts, gift commitments, and schedules.

## Resource



```nolang
/connect/fundraising/commitments
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/fundraising/commitments
```

## Available Version

60.0

## HTTP Methods

POST

**See Also**

- [_Nonprofit Cloud Developer Guide_: Fundraising](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_fundraising_dev_guide.htm)

## Request Body for POST

**note:** You can pass the campaign, donor, and designation IDs in an `externalId` object containing `fieldName` and `fieldValue`.

### JSON Example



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

### Properties

| Name                 | Type                                                                                           | Description                                                                                      | Required or Optional | Available Version |
| -------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `commitments`        | [Create Commitment Request Input[]](../requests/connect-requests-create-commitment-request.md) | Details of the request to create the commitment. Limited to 100 commitments in a single request. | Required             | 60.0              |
| `processing​Options` | [Processing Options Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/requests/connect-requests-processing-options-detail.md)  | Options for donor matching process and gift validation pausing.                                  | Optional             | 60.0              |

## Response Body for POST

[Create Commitment](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-create-commitment-output.md)
