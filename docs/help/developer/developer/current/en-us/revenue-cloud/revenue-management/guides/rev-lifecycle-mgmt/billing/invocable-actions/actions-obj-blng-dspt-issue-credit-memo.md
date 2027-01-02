---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e509029d109c165cf7afec2eda063c64ba480a48d923ebb340c5e52c6bb84ee
title: Issue Credit Memo Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-blng-dspt-issue-credit-memo.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-blng-dspt-issue-credit-memo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dbf76dac5f4020d002637569e8a1d01c7afe0ed4b7a9a48292dd0643bcaa71f
products:
  - Revenue Cloud
---

# Issue Credit Memo Action

Issue credit memos for disputed invoices to resolve billing disputes.

Specify the credit request list to automate the creation of credit memos during the dispute resolution process. The credit request list includes the invoice ID, the total credit amount, an optional description, and a detailed list of specific invoice lines with their corresponding credit amounts.

This action is available in API version 66.0 and later.

## Special Access Rules

The Issue Credit Memo Action is available in Enterprise, Developer, and Unlimited Editions where Dispute Management is enabled in Billing.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/blngDsptIssueCreditMemo`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`creditRequest​List`|Apex-defined|List of Apex-defined creditRequestInputRepresentations objects that contains the invoice ID, credit amount, description, and a list of creditLineRequestInputRepresentations objects. The creditLineRequestInputRepresentations objects include the invoice line ID, credit line amount, and a description. See [CreditLineRequestInputRepresentations](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_class_IssueCreditMemo_CreditLineRequestInputRepresentations.htm) Apex class.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`creditResponse`|Apex-defined|An Apex-defined creditResponseOutputRepresentations object that contains the status and any additional information.|

## Example

**POST**

This sample request is for the Issue Credit Memo action.


```nolang
{
  "inputs": [
    {
      "creditRequestList": [
        {
          "invoiceId": "801xx000003GYexAAG",
          "creditAmount": 100,
          "description": "Credit for disputed charges",
          "creditLineRequestInputRepresentations": [
            {
              "invoiceLineId": "801xx000003GYeyAAG",
              "creditLineAmount": 50,
              "description": "Line-level credit"
            }
          ]
        }
      ]
    }
  ]
}
```

This sample response is for the Issue Credit Memo action.


```nolang
[
  {
    "actionName": "blngDsptIssueCreditMemo",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "creditResponse": {
        "success": true,
        "message": "Credit memo issued successfully"
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

