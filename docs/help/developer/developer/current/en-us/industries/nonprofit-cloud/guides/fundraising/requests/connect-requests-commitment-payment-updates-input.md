---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44bd601bd116e8083c736cf6ea6f98f8c024f38c30674f59a319ad198308699c
title: Commitment Payment Updates Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-commitment-payment-updates-input.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-commitment-payment-updates-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56f41ad3095cc9a6bbb00d5804eb929fda66c584b1092263d150f62e4fb45c34
products:
  - Nonprofit
---

# Commitment Payment Updates Input

Input representation of the details of the payment update to the fundraising commitments.

## JSON Example



```nolang
{
  "updates": [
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
  ]
}
```

## Properties

| Name      | Type                                                                                                 | Description                                                    | Required or Optional | Available Version |
| --------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | -------------------- | ----------------- |
| `updates` | [Commitment Payment Updates Request Input[]](connect-requests-commitment-payment-updates-request.md) | Contains the request details to update the commitment payment. | Required             | 60.0              |
