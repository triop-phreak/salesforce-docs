---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 022a9ac1343040f13a05030eee735602b8b228205cea525f13805e52551ca122
title: Commitments Payment Updates (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/resources/connect-resources-commitments-payment-update.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-commitments-payment-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9c7ec21ecd385b9155f350efdebaba9613ba1e289d8df6f467ba89098f694bf
products:
  - Nonprofit
---

# Commitments Payment Updates (POST)

Update the metadata for your payment instruments for all active gift commitments.

## Resource



```nolang
/connect/fundraising/commitments/payment-updates
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/fundraising/commitments/payment-updates
```

## Available Version

60.0

## HTTP Methods

POST

**See Also**

- [_Nonprofit Cloud Developer Guide_: Fundraising](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_fundraising_dev_guide.htm)

## Request Body for POST

**note:** You can pass the commitment ID in an `externalId` object containing `fieldName` and `fieldValue`.

### JSON Example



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

### Properties

| Name      | Type                                                                                                             | Description                                                    | Required or Optional | Available Version |
| --------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | -------------------- | ----------------- |
| `updates` | [Commitment Payment Updates Request Input[]](../requests/connect-requests-commitment-payment-updates-request.md) | Contains the request details to update the commitment payment. | Required             | 60.0              |

## Response Body for POST

[Commitment Payment Updates](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-commitment-payment-updates-output.md)
