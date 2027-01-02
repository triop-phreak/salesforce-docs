---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b91e044270c4fc6d95a3c1487d30deb8b103709a816c6b2257a6e1b72eff69c
title: Gifts Transactions (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/resources/connect-resources-gift-transaction-post.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-gift-transaction-post.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e42fc5c1c9fd57121776c4112c41a5a4fa2fdaf833eaec68af8d2dd066d16066
products:
  - Nonprofit
---

# Gifts Transactions (POST)

Create gift transactions with related new or matched donor, optional transaction designations, and payment-instrument metadata. This API supports custom fields for the donor account and gift transaction.

## Resource



```nolang
/connect/fundraising/gifts
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/fundraising/gifts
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
  "gifts": [
    {
      "amount": 150.25,
      "currencyIsoCode": "USD",
      "receivedDate": "2024-07-06",
      "donorCoverAmount": 0.25,
      "transactionStatus": "Unpaid",
      "commitmentId": "00x324303243fsfd",
      "paymentIdentifier": "1234",
      "gatewayTransactionFee": 0.75,
      "processorTransactionFee": 0.45,
      "processorReference": "cls-1247586928747",
      "gatewayReference": "102656693ac3ca6e0cdafbfe89ab99",
      "lastGatewayResponseCode": "invalid_cvc",
      "lastGatewayErrorMessage": "The card's security code is invalid. Check the card's security code or use a different card.",
      "lastGatewayProcessedDateTime": "2023-07-06T21:57:51Z",
      "campaign": {
        "id": "701y0030d0zk6t06f4"
      },
      "outreachSourceCode": {
        "id": "0gx000d0d0d0FD",
        "sourceCode": "AnimalEmailCampaign2023"
      },
      "donor": {
        "donorType": "individual",
        "id": "0015500000WO1ZiAAL",
        "firstName": "Daniel",
        "lastName": "Chavez",
        "phone": "510-432-1234",
        "email": "danielchavez@salesforce.com",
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
        "type": "credit card",
        "accountHolderName": "Daniel Chavez",
        "expiryMonth": "10",
        "expiryYear": "2026",
        "last4": "4321",
        "cardBrand": "Diners club",
        "bankName": "chase",
        "digitalWalletProvider": "Diner's Club",
        "bankAccountHolderType": "primary",
        "bankAccountType": "checking",
        "bankAccountNumber": "123456",
        "bankCode": "HBUK",
        "gatewayName": "Gateway",
        "processorName": "centpro",
        "processorPaymentReference": "string",
        "gatewayReference": "string"
      },
      "designations": [
        {
          "designationId": "0gd0030f0303024",
          "percent": 10,
          "amount": 150.25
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

| Name                 | Type                                                                                          | Description                                                     | Required or Optional | Available Version |
| -------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | -------------------- | ----------------- |
| `gifts`              | [Create Gift Request Input[]](../requests/connect-requests-create-gift-request.md)            | Details of the request to create the gift.                      | Required             | 60.0              |
| `processing​Options` | [Processing Options Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/requests/connect-requests-processing-options-detail.md) | Options for donor matching process and gift validation pausing. | Optional             | 60.0              |

## Response Body for POST

[Create Gift](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-create-gift-output.md)
