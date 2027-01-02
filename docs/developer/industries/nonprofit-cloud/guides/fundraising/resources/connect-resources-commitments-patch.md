---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5424b3a57463c3c7d8064d90d7c144d5cdeb096b6d871d84f85b190b134da16e
title: Commitments (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/resources/connect-resources-commitments-patch.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-commitments-patch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7366de502c93b57703dcb59bcaae54041d82ba6c09253eb3e3f2e39fbedf3cb
products:
  - Nonprofit
---

# Commitments (PATCH)

Modify the data for the schedule, campaign, outreach source code, donor, and payment instrument on an active gift commitment.

## Resource



```nolang
/connect/fundraising/commitments/{commitmentId}
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect​/fundraising/commitments/6gc0000AbCdZF9q
```

## Available Version

60.0

## HTTP Methods

PATCH

**See Also**

- [_Nonprofit Cloud Developer Guide_: Fundraising](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_fundraising_dev_guide.htm)

## Request Body for PATCH

**note:** You can pass the campaign, donor, and designation IDs in an `externalId` object containing `fieldName` and `fieldValue`.

### JSON Example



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

### Properties

| Name                                   | Type                                                                                          | Description                                                                                                                                                                                                                                  | Required or Optional | Available Version |
| -------------------------------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `amount`                               | Double                                                                                        | Gift amount of each transaction associated with the gift commitment schedule.                                                                                                                                                                | Required             | 60.0              |
| `campaign`                             | [Campaign Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/requests/connect-requests-campaign-detail.md)                           | Campaign that's associated with the gift commitment.                                                                                                                                                                                         | Optional             | 60.0              |
| `currency​IsoCode`                     | String                                                                                        | Currency ISO code of the gift commitment.                                                                                                                                                                                                    | Optional             | 60.0              |
| `donorId`                              | [Donor Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/requests/connect-requests-donor-detail.md)                           | Person, household, or organization account associated with the commitment.                                                                                                                                                                   | Optional             | 60.0              |
| `endDate`                              | String                                                                                        | End date of the new schedule for this gift commitment. The format is `YYYY-MM-DD`.                                                                                                                                                           | Optional             | 60.0              |
| `giftCommitment​Custom​Fields`         | [Custom Field Details[]](../requests/connect-requests-custom-field-detail.md)                 | Custom fields of the gift commitment.                                                                                                                                                                                                        | Optional             | 60.0              |
| `giftCommitment​Schedule​CustomFields` | [Custom Field Details[]](../requests/connect-requests-custom-field-detail.md)                 | Custom fields of the gift commitment schedule.                                                                                                                                                                                               | Optional             | 60.0              |
| `outreach​Source​Code`                 | [Outreach Source Code Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/requests/connect-requests-outreach-source-code-detail.md)   | Outreach source code that's associated with the campaign for the gift commitment.                                                                                                                                                            | Optional             | 60.0              |
| `payment​Instrument`                   | [Payment Instrument Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/requests/connect-requests-payment-instrument-detail.md)       | Payment instrument that's used to complete the transaction.                                                                                                                                                                                  | Required             | 60.0              |
| `processing​Options`                   | [Processing Options Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/requests/connect-requests-processing-options-detail.md) | Options for donor matching process and gift validation pausing                                                                                                                                                                               | Optional             | 60.0              |
| `startDate`                            | String                                                                                        | Start date of the new schedule for this gift commitment. The format is `YYYY-MM-DD`.                                                                                                                                                         | Required             | 60.0              |
| `transaction​Day`                      | String                                                                                        | Specifies the day of the month to create gift transactions in the future for a monthly transaction period. If you select the day as 29 or 30, the gift transaction is created on the last day for the months that don't have that many days. | Optional             | 60.0              |
| `transaction​Interval`                 | Integer                                                                                       | Transaction interval that's applicable to an incoming transaction in the commitment.                                                                                                                                                         | Optional             | 60.0              |
| `transaction​Period`                   | String                                                                                        | Transaction period that's applicable to the incoming transaction in the commitment. When `type` is `pledge`, this property must be set to `Custom`. If `transactionPeriod` is not provided, the default is `Custom`.                         | Required             | 60.0              |
| `type`                                 | String                                                                                        | Type of transaction. Possible values are: Pledge or `Recurring`. The default value is `Recurring`.                                                                                                                                           | Optional             | 62.0              |

## Response Body for PATCH

[Update Commitment](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-update-commitment-output.md)
