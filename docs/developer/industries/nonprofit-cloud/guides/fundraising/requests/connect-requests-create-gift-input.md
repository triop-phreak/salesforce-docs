---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a735b4ea0adf10a044652b15ae9ea5f01491a27707f0252e102d6e7690eb46b
title: Create Gift Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-create-gift-input.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-create-gift-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94dd3ac30cd7a58290eb393ea362deb6a40e234b439d39e273400aa0f5c5f36f
products:
  - Nonprofit
---

# Create Gift Input

Input representation of the request to create gifts, including donor details, amount, and payment method.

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

## Properties

| Name                 | Type                                                                              | Description                                                     | Required or Optional | Available Version |
| -------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------- | -------------------- | ----------------- |
| `gifts`              | [Create Gift Request Input[]](connect-requests-create-gift-request.md)            | Details of the request to create the gift.                      | Required             | 60.0              |
| `processing​Options` | [Processing Options Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-processing-options-detail.md) | Options for donor matching process and gift validation pausing. | Optional             | 60.0              |
