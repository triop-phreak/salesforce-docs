---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f0409ed5d0e5a111d6a11cde2e153a6669a6934a160bdbdcd3c1c23b6d50503
title: Update Commitment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-update-commitment-input.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-update-commitment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 629c45a87eedbe699f3226e8c9bba0353a5379c6cb6daed9e5970ed61eaa3d86
products:
  - Nonprofit
---

# Update Commitment Input

Input representation of the request to update a commitment.

## JSON Example



```nolang
{
  "amount": 150.25,
  "type": "pledge",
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
  "processingOptions": {
    "donorOptions": {
      "defaultUpdateLogic": "update_all"
    },
    "disableGiftTransactionValidations": true,
    "disableGiftCommitmentValidations": true,
    "disableGiftCommitmentScheduleValidations": true
  },
  "donor": {
    "donorType": "individual",
    "organizationName": "ABC Inc.",
    "firstName": "Daniel",
    "lastName": "Chavez",
    "phone": "510-434-8920",
    "email": "d.chavez@salesforce.com",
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
    ],
    "paymentInstrument": {
      "type": "Credit Card",
      "accountHolderName": "Daniel Chavez",
      "expiryMonth": "10",
      "expiryYear": "2026",
      "last4": "4321",
      "cardBrand": "Diner's Club",
      "bankName": "chase",
      "digitalWalletProvider": "EProvider",
      "bankAccountHolderType": "primary",
      "bankAccountType": "checking",
      "bankAccountNumber": "123456",
      "bankCode": "HBUK",
      "gatewayName": "Gateway",
      "processorName": "Centpro",
      "processorPaymentReference": "string",
      "gatewayReference": "string"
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
    ]
  }
}
```

## Properties

| Name                                   | Type                                                                              | Description                                                                                                                                                                                                                                  | Required or Optional | Available Version |
| -------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `amount`                               | Double                                                                            | Gift amount of each transaction associated with the gift commitment schedule.                                                                                                                                                                | Required             | 60.0              |
| `campaign`                             | [Campaign Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-campaign-detail.md)                           | Campaign that's associated with the gift commitment.                                                                                                                                                                                         | Optional             | 60.0              |
| `currency​IsoCode`                     | String                                                                            | Currency ISO code of the gift commitment.                                                                                                                                                                                                    | Optional             | 60.0              |
| `donorId`                              | [Donor Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-donor-detail.md)                           | Person, household, or organization account associated with the commitment.                                                                                                                                                                   | Optional             | 60.0              |
| `endDate`                              | String                                                                            | End date of the new schedule for this gift commitment. The format is `YYYY-MM-DD`.                                                                                                                                                           | Optional             | 60.0              |
| `giftCommitment​Custom​Fields`         | [Custom Field Details[]](connect-requests-custom-field-detail.md)                 | Custom fields of the gift commitment.                                                                                                                                                                                                        | Optional             | 60.0              |
| `giftCommitment​Schedule​CustomFields` | [Custom Field Details[]](connect-requests-custom-field-detail.md)                 | Custom fields of the gift commitment schedule.                                                                                                                                                                                               | Optional             | 60.0              |
| `outreach​Source​Code`                 | [Outreach Source Code Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-outreach-source-code-detail.md)   | Outreach source code that's associated with the campaign for the gift commitment.                                                                                                                                                            | Optional             | 60.0              |
| `payment​Instrument`                   | [Payment Instrument Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-payment-instrument-detail.md)       | Payment instrument that's used to complete the transaction.                                                                                                                                                                                  | Required             | 60.0              |
| `processing​Options`                   | [Processing Options Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-processing-options-detail.md) | Options for donor matching process and gift validation pausing                                                                                                                                                                               | Optional             | 60.0              |
| `startDate`                            | String                                                                            | Start date of the new schedule for this gift commitment. The format is `YYYY-MM-DD`.                                                                                                                                                         | Required             | 60.0              |
| `transaction​Day`                      | String                                                                            | Specifies the day of the month to create gift transactions in the future for a monthly transaction period. If you select the day as 29 or 30, the gift transaction is created on the last day for the months that don't have that many days. | Optional             | 60.0              |
| `transaction​Interval`                 | Integer                                                                           | Transaction interval that's applicable to an incoming transaction in the commitment.                                                                                                                                                         | Optional             | 60.0              |
| `transaction​Period`                   | String                                                                            | Transaction period that's applicable to the incoming transaction in the commitment. When `type` is `pledge`, this property must be set to `Custom`. If `transactionPeriod` is not provided, the default is `Custom`.                         | Required             | 60.0              |
| `type`                                 | String                                                                            | Type of transaction. Possible values are: Pledge or `Recurring`. The default value is `Recurring`.                                                                                                                                           | Optional             | 62.0              |
