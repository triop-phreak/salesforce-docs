---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: feda2c34e93c7e70bc6e8dc0f1c22a1e007649f7ba4f19edd214c4a4782aceb6
title: Process Refund Credit Memo Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-process-refund-credit-memo.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-process-refund-credit-memo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1376f615d2b60d765037aa951b70a0990c77a504f7bb7707d33de8cc828420a
products:
  - Revenue Cloud
---

# Process Refund Credit Memo Action

Initiates a refund against a posted credit memo. This action locks the credit memo, calls the Commerce Refund API, and returns the refund and application record IDs.

This action is available in API version 68.0 and later.

## Special Access Rules

The Process Refund Credit Memo action is available in Enterprise, Unlimited, and Developer Editions where Billing is enabled. To use this action, your org needs the Payment Run Advance permission.

## Supported REST HTTP Methods

**URI:**`/services/data/v68.0/actions/standard/processUnreferencedRefund`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:**`Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

| Input             | Type      | Description                                                                                                                                |
| ----------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `appliedToId`     | reference | Required. ID of the posted credit memo to refund against.                                                                                  |
| `currencyIsoCode` | string    | Optional. ISO currency code for the refund. Required when multi-currency is enabled. The value must match the currency of the credit memo. |
| `refundNotes`     | string    | Optional. Notes stored in the refund record comments.                                                                                      |
| `paymentMethodId` | reference | Optional. ID of the payment method to issue the refund on. The payment method must be valid and active.                                    |
| `refundAmount`    | double    | Required. Amount to refund. The value must be greater than 0 and less than or equal to the remaining balance of the credit memo.           |
| `refundReason`    | string    | Optional. Reason for the refund.                                                                                                           |

## Outputs

| Output                  | Type         | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ----------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `processRefundResponse` | Apex-defined | The Apex [ProcessRefundCreditMemoResponse](https://developer.salesforce.com/docs/revenue/revenue-management/apex-reference/ns-processrefundcreditmemo/processrefundcreditmemoresponse/apex-class-processrefundcreditmemo-processrefundcreditmemoresponse.md) record that contains the result of the refund operation. The record contains these fields.<ul><li>`success` (boolean)—Indicates whether the refund was processed successfully (`true`) or not (`false`).</li><li>`refundId` (string)—ID of the refund record that's created.</li><li>`applications` (list of Apex-defined [ProcessRefundCreditMemoApplicationResponse](https://developer.salesforce.com/docs/revenue/revenue-management/apex-reference/ns-processrefundcreditmemo/processrefundcreditmemoapplicationresponse/apex-class-processrefundcreditmemo-processrefundcreditmemoapplicationresponse.md) records)—Application records that link the refund to the credit memo. In each record, `applicationId` is the ID of the `CreditMemoRefund` or `CreditMemoLineRefund` record. The `appliedToId` is the ID of the credit memo or credit memo line that the refund is applied to. For a header-level credit memo, the list contains one `CreditMemoRefund` record. For a line-level credit memo, the list contains one `CreditMemoLineRefund` record for each credit memo line that the refund is applied to.</li><li>`errors` (list of Apex-defined [ProcessRefundCreditMemoErrorResponse](https://developer.salesforce.com/docs/revenue/revenue-management/apex-reference/ns-processrefundcreditmemo/processrefundcreditmemoerrorresponse/apex-class-processrefundcreditmemo-processrefundcreditmemoerrorresponse.md) records)—Errors returned if the refund wasn't processed successfully. Each error contains an `errorCode` and a `message`. Possible error codes are:<ul><li>`AMOUNT_EXCEEDS_BALANCE`—The refund amount exceeds the remaining balance on the credit memo.</li><li>`CREDIT_MEMO_LOCKED`—The credit memo is locked by another operation.</li><li>`EXTERNAL_SERVICE_EXCEPTION`—The Commerce Refund API request failed without a more specific error.</li><li>`INVALID_CREDIT_MEMO`—The specified credit memo isn't in a valid state for refund processing.</li><li>`LIMIT_EXCEEDED`—The number of requests exceeds the limit of 50.</li><li>`MISSING_REQUIRED_FIELD`—A required input parameter is missing.</li></ul></li></ul> |

## Example

**POST**

This sample request is for the Process Refund Credit Memo action.



```nolang
{
  "inputs": [
    {
      "appliedToId": "0PMxx0000000001AAA",
      "refundAmount": 100,
      "currencyIsoCode": "USD",
      "refundReason": "Customer requested refund",
      "paymentMethodId": "08pxx0000000001AAA",
      "refundNotes": "Refund processed per case 00298475."
    }
  ]
}
```

This sample response shows a successful invocation.



```nolang
[
  {
    "actionName": "processUnreferencedRefund",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "processRefundResponse": {
        "success": true,
        "refundId": "0Rfxx0000000001AAA",
        "applications": [
          {
            "applicationId": "0CMxx0000000001AAA",
            "appliedToId": "0PMxx0000000001AAA"
          }
        ],
        "errors": []
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

This sample shows an error response for a credit memo that's locked by another operation.



```nolang
[
  {
    "actionName": "processUnreferencedRefund",
    "errors": [
      {
        "statusCode": "CREDIT_MEMO_LOCKED",
        "message": "The Credit Memo is currently locked by another operation. Please try again.",
        "fields": []
      }
    ],
    "invocationId": null,
    "isSuccess": false,
    "outcome": null,
    "outputValues": null,
    "sortOrder": -1,
    "version": 1
  }
]
```
