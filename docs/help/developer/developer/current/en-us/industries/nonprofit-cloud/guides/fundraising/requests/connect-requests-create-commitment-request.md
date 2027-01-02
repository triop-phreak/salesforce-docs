---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec0c7409b8c51da336486d0aa87eff283f6dd599d43aac95fa9cff4a854604c4
title: Create Commitment Request Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-create-commitment-request.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-create-commitment-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45fd6cf6dc279abaf76346612c3831654e7033011c55033665c02cc1dde5fc16
products:
  - Nonprofit
---

# Create Commitment Request Input

Input representation of the request to create a recurring gift commitment. This request body accepts an array of commitment requests. However, for the API version 60.0, up to 100 commitments is supported per request.\<

To include the standard fields for the donor account, use the [Create Commitment Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-create-commitment-input.md) request body to specify the standard fields.

## JSON Example

**note:** You can pass the campaign, donor, and designation IDs in an `externalId` object containing `fieldName` and `fieldValue`.



```nolang
{
  "commitments": [
    {
      "amount": 15,
      "type": "pledge",
      "currencyIsoCode": "USD",
      "transactionInterval": 1,
      "transactionDay": "1",
      "startDate": "2023-11-01",
      "endDate": "",
      "outreachSourceCode": {
        "sourceCode": "AnimalEmailCampaign2023"
      },
      "donor": {
        "donorType": "individual",
        "id": "0015500000WO1ZixxL",
        "firstName": "Daniel",
        "lastName": "Chavez",
        "phone": "510-432-1234",
        "email": "d.chavez@salesforce.com",
        "address": [
          {
            "street": "123 Main Street",
            "city": "Tardis",
            "state": "NJ",
            "postalCode": "08638",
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
        "digitalWalletProvider": "",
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
          "designationId": "0gd0030f0303xx4",
          "percent": 0
        }
      ],
      "firstTransaction": {
        "amount": 15,
        "receivedDate": "2023-11-02",
        "donorCoverAmount": 0.25,
        "transactionStatus": "Paid",
        "gatewayTransactionFee": 0.75,
        "processorTransactionFee": 0.045,
        "processorReference": "cls-1247586928747",
        "gatewayReference": "102656693ac3ca6e0cdafbfe89ab99",
        "lastGatewayResponseCode": "",
        "lastGatewayErrorMessage": "",
        "lastGatewayProcessedDateTime": "2023-11-02T21:57:51Z"
      }
    }
  ]
}
```

## Properties

| Name                                   | Type                                                                                  | Description                                                                                                                                                                                                               | Required or Optional | Available Version |
| -------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `accountCustomFields`                  | [Custom Field Details Input[]](connect-requests-custom-field-detail.md)               | Standard and custom fields for the donor account.                                                                                                                                                                         | Optional             | 60.0              |
| `amount`                               | Double                                                                                | Expected amount of the gift transaction in the commitment schedule.                                                                                                                                                       | Required             | 60.0              |
| `campaign`                             | [Campaign Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-campaign-detail.md)                         | Campaign that's associated with the commitment.                                                                                                                                                                           | Optional             | 60.0              |
| `currency​IsoCode`                     | String                                                                                | Currency ISO code for the commitment.                                                                                                                                                                                     | Optional             | 60.0              |
| `designations`                         | [Designation Details Input[]](connect-requests-designation-detail.md)                 | Default gift designations that are associated with the commitment.                                                                                                                                                        | Optional             | 60.0              |
| `donor`                                | [Donor Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-donor-detail.md)                               | Person, household, or organization account that's associated with the commitment.                                                                                                                                         | Required             | 60.0              |
| `endDate`                              | String                                                                                | Date when the total amount of the commitment is expected to be paid. The default format is `YYYY-MM-DD`.                                                                                                                  | Required             | 60.0              |
| `first​Transaction`                    | [Transaction Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-transaction-detail.md)                   | First transaction of the commitment. Note: When `type` is `pledge`, this property cannot be included.                                                                                                                     | Optional             | 60.0              |
| `giftCommitment​CustomFields`          | [Custom Field Details Input[]](connect-requests-custom-field-detail.md)               | Standard and custom fields of the gift commitment.                                                                                                                                                                        | Optional             | 60.0              |
| `giftCommitment​Schedule​CustomFields` | [Custom Field Details Input[]](connect-requests-custom-field-detail.md)               | Standard and custom fields of the gift commitment schedule.                                                                                                                                                               | Optional             | 60.0              |
| giftTransaction​CustomFields           | [Custom Field Details Input[]](connect-requests-custom-field-detail.md)               | Custom fields for the gift transaction. The giftTransactionCustomFields property also accepts the standard fields for the gift transaction.                                                                               | Optional             | 60.0              |
| `outreach​SourceCode`                  | [Outreach Source Code Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-outreach-source-code-detail.md) | Outreach source code that's associated with the campaign for the gift commitment schedule.                                                                                                                                | Optional             | 60.0              |
| `payment​Instrument`                   | [Payment Instrument Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-payment-instrument-detail.md)     | Payment instrument that's used to complete the transaction.                                                                                                                                                               | Required             | 60.0              |
| `payment​Processor​CommitmentId`       | String                                                                                | Reference number of the commitment that was assigned by the processor.                                                                                                                                                    | Optional             | 60.0              |
| `startDate`                            | String                                                                                | Date from when the commitment is in effect. The default format is `YYYY-MM-DD`.                                                                                                                                           | Required             | 60.0              |
| `transaction​Day`                      | String                                                                                | Day of the month to create gift transaction in the future for a monthly transaction period. If you select the day as 29 or 30, the gift transaction is created on the last day for months that don't have that many days. | Optional             | 60.0              |
| `transaction​Interval`                 | Integer                                                                               | Transaction interval that's applicable to the incoming transaction in the commitment.                                                                                                                                     | Optional             | 60.0              |
| `transaction​Period`                   | String                                                                                | Transaction period that's applicable to the incoming transaction in the commitment. When `type` is `pledge`, this property must be set to `Custom`. If `transactionPeriod` is not provided, the default is `Custom`.      | Required             | 60.0              |
| `type`                                 | String                                                                                | Type of transaction. Possible values are: Pledge or `Recurring`. The default value is `Recurring`.                                                                                                                        | Optional             | 62.0              |
