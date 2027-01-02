---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6191d04449b69f1e036a98a2c276cd13f3c9517e067e116f3da7456676efe5d0
title: Transactions Payment Updates (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/resources/connect-resources-transaction-payment-update.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-transaction-payment-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0014fed8a38a090c8dde32060339db7faf42cb5f2c3d5582d6bf9b66efd834e
products:
  - Nonprofit
---

# Transactions Payment Updates (POST)

Update the gateway and processor metadata for gift transactions. This API supports updating only the properties that are specified in the request body. If you include any other standard or custom fields in the request body beyond the specified properties, an error is shown.

## Resource



```nolang
/connect/fundraising/transactions/payment-updates
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/fundraising/transactions/payment-updates
```

## Available Version

60.0

## HTTP Methods

POST

**See Also**

- [_Nonprofit Cloud Developer Guide_: Fundraising](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_fundraising_dev_guide.htm)

## Request Body for POST

**note:** You can pass the transaction ID in an `externalId` object containing `fieldName` and `fieldValue`..

### JSON Example



```nolang
{
  "updates": [
    {
      "giftTransactionId": "6TR5500000WO1ZIFGE",
      "transactionStatus": "Unpaid",
      "processorReference": "string",
      "gatewayReference": "string",
      "lastGatewayResponseCode": "invalid_cvc",
      "lastGatewayErrorMessage": "The card's security code is invalid. Check the card's security code or use a different card.",
      "lastGatewayProcessedDateTime": "2023-07-06T21:57:51Z"
    }
  ]
}
```

### Properties

| Name      | Type                                                                                                             | Description                                                            | Required or Optional | Available Version |
| --------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | -------------------- | ----------------- |
| `updates` | [Transaction Payment Update Request Input[]](../requests/connect-requests-transaction-payment-update-request.md) | Contains the details of the request to update the transaction payment. | Required             | 60.0              |

## Response Body for POST

[Transaction Payment Updates](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-transaction-payment-updates-output.md)
