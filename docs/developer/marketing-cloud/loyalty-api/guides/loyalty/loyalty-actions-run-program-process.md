---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b9f57f75d4e2d9e558542a1903e89dff356eb128b433923f2787d79c2a946b6
title: Run Program Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-run-program-process.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-run-program-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aecc2dca04cb2b53562699dabbfb493b43ab8c931aebc6719c33aba9ed2208cf
products:
  - Loyalty Management
---

# Run Program Process

This action lists custom actions associated with all the available loyalty program processes. You can trigger an active loyalty program process using its corresponding custom invocable action.

This action is available in API version 56.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v56.0/actions/custom/runProgramProcess/<actionName>`

**note:** `<actionname>` is the name of the custom action associated with an active loyalty program process. The custom action name consists of the name of the loyalty program that the process belongs to followed by a delimiter, and then the name of the process. The delimiter is `SLI`. The program name, the delimiter, and the process name are seperated by underscores. If your loyalty program and process names have spaces, the spaces are replaced with underscores.

If the name of your loyalty program is InnerCircle and process name is Issue Voucher, then the action name is `InnerCircle_SLI_Issue_Voucher`. If the name of your loyalty program is Inner Circle and process name is IssueVoucher, then the action name is `Inner_Circle_SLI_IssueVoucher`.

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

Vary depending on the Loyalty Program Process setup action.

## Outputs

Standard invocable action result parameters, such as `isSuccess` and `errors` along with other parameters that vary depending on the inputs.

| Output      | Type          | Description                                           |
| ----------- | ------------- | ----------------------------------------------------- |
| `errors`    | List\<String> | A list of error messages if the operation fails.      |
| `isSuccess` | Boolean       | Indicates whether the operation is successful or not. |

## Examples

This section has the sample request and response for triggering the Credit Points Program Process.

**Sample Resource:** /services/data/v*56.0*/actions/custom/runProgramProcess/NTO_SLI_CreditPoints

**Sample request**

Here’s an example POST request that has the inputs, such as, Loyalty Program member ID, points to credit, and other transaction details:



```nolang
{
  "inputs": [
    {
      "TransactionJournal": {
        "ActivityDate": "2022-11-27T00:00:00Z",
        "BookingDate": "2022-10-23",
        "EndDate": "2022-10-23T00:00:00Z",
        "ExternalTransactionNumber": "1",
        "InvoiceDate": "2022-10-23",
        "JournalTypeName": "Accrual",
        "JournalSubTypeName": "xyz",
        "LoyaltyProgramId": "0lpRM0000004D53YAE",
        "MemberId": "0lMRM0000004Eqv2AE",
        "TransactionAmount": 45,
        "Status": "Processed"
      },
      "PointsToCredit": "100"
    }
  ]
}
```

**Sample response**

Here’s an example response of a successful credit points program operation:



```nolang
{
  "actionName": "NTO_SLI_CreditPoints",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "PointsCredited": 100
  }
}
```
