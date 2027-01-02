---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d85575f6bed6b365077bc379f006a529d2c263065c7652a283784ae821bbcf3e
title: Transaction Payment Updates Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-transaction-payment-updates-input.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-transaction-payment-updates-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aca109627529b9960de92308cc8e1acea8a448cd88fc61fc565d6ae7d6a2937a
products:
  - Nonprofit
---

# Transaction Payment Updates Input

Input representation of the gateway and processor metadata to update the transaction payment. If you include any other standard or custom fields in the request body beyond the specified properties, an error is shown.

## JSON Example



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

## Properties

| Name      | Type                                                                                                 | Description                                                            | Required or Optional | Available Version |
| --------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | -------------------- | ----------------- |
| `updates` | [Transaction Payment Update Request Input[]](connect-requests-transaction-payment-update-request.md) | Contains the details of the request to update the transaction payment. | Required             | 60.0              |
