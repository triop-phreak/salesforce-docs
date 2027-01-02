---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56ad23e775e8fca7f340290a7155fef3158cb284358146afdd2d66ccac2b9996
title: Apply Payments and Credits by Rules Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-apply-rules.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-apply-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 435b628ea559aa2fae73ad925348135602e30879b25f1df802f8374da0572dba
products:
  - Revenue Cloud
---

# Apply Payments and Credits by Rules Action

Apply payments and credits to posted invoices by adhering to the specified rules.

This action uses predefined logic to allocate payments and credits, reducing any manual intervention and errors.

This action is available in API version 66.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/applyPaymentsAndCreditsByRules`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`accountId`|reference|Required. The ID of the account to perform the settlement of payments and credits against invoices in adherence with the applied rules.|
|`targetDate`|date|Optional. The date used to select invoices and invoice lines with a posted date equal to or later than the target date to apply payments and credits.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`rulesApplicationResponse`|Apex-defined|The Apex [RulesApplicationResponse](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_class_RulesAppln_RulesApplicationResponse.htm) record that contains the results of rules application including the list of applied rules, application details, and any errors.|

## Example

**POST**

Here's a sample request for the Apply Payments and Credits by Rules action.


```nolang
{
  "inputs": [
    {
      "accountId": "001AAC0001NmajhYBB",
      "targetDate": "2025-08-27"
    }
  ]
}
```

Here's a sample success response for the Apply Payments and Credits by Rules action.


```nolang
[
  {
    "actionName": "applyPaymentsAndCreditsByRules",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "rulesApplicationResponse": {
        "rulesApplicationSummary": {
          "totalPaymentApplications": 1,
          "totalCreditMemoApplications": 1,
          "fetchedPaymentsCount": 1,
          "fetchedCreditMemosCount": 1,
          "areAllInvoicesConsidered": true
        },
        "isSuccess": true,
        "errors": null,
        "appliedRules": [
          "Match Balance",
          "Prioritize Highest Balance Invoices"
        ]
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

Here's a sample error response for the Apply Payments and Credits by Rules action.


```nolang
[
  {
    "actionName": "applyPaymentsAndCreditsByRules",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "rulesApplicationResponse": {
        "rulesApplicationSummary": null,
        "isSuccess": false,
        "errors": [
          {
            "message": "We couldn't find eligible invoices to apply rules-based credits and payments. ",
            "errorCode": null
          }
        ],
        "appliedRules": null
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

