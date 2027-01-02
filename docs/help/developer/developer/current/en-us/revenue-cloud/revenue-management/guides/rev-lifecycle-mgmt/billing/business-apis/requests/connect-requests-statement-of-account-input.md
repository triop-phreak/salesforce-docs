---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 475be8847d8ba242a38a0c3fbd563041c5da3d662d17f07657b8e3b9a60a6e95
title: Account Statement Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-statement-of-account-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-statement-of-account-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ae92b448287a37080e1b035de3082e70a7de8b97edda73911b563e6235761e1
products:
  - Revenue Cloud
---

# Account Statement Input

Input representation of the details required to generate a comprehensive account statement with transaction history and balance information.

## JSON Example


```nolang
{
  "shouldShowOpenBalancesOnly": false,
  "startDate": "2025-09-01",
  "transactionTypes": {
    "transactionTypes": [
      "Invoice"
    ]
  },
  "sortBy": "DueDate",
  "sortingOrder": "Ascending",
  "associatedAccountIds": {
    "associatedAccountIds": [
      "001xx000003DGb5AAG",
      "001xx000003DGb6AAG"
    ]
  },
  "documentTemplateId": "0TRxx000000002YGAQ",
  "correlationId": "monthly-statement-sept-2025",
  "customFields": "{\"Invoice\": [\"TotalAmountWithTax\"], \"Account\": {\"base\": [\"Phone\", \"Fax\"], \"associated\": [\"Website\"]}}}"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`associatedAccountIds`|String[]|List of associated account IDs from hierarchy to include in the statement. You can specify up to 50 accounts.|Optional|66.0|
|`correlationId`|String|Correlation ID for tracking the request across systems.|Optional|66.0|
|`customFields`|String|JSON string specifying custom fields to include in the statement. As a best practice, we recommend that you limit the number of custom fields up to 30 fields. Valid objects to specify the associated fields are `Invoice`, `CreditMemo`, `Payment`, `DebitMemo`, `Refund`, or `Account`. Here's the expected format.|Optional|67.0|
|`documentTemplateId`|String|Document template ID to use for PDF generation. If you don’t specify a value, the system auto-resolves by using the default template.|Optional|66.0|
|`shouldShowOpenBalancesOnly`|Boolean|Indicates whether to show open balances only (`true`) or not (`false`). If set to `true`, the API shows only accounts with non-zero balances. If set to `false`, this API shows complete transaction history within the date range from the start date.|Optional|66.0|
|`sortBy`|String|Criteria for sorting transactions. The default and valid value is `Date`.|Optional|66.0|
|`sortingOrder`|String|Sort order for transactions. Valid values are `Ascending` or `Descending`. The default value is `Descending`.|Optional|66.0|
|`startDate`|String|Start date for the transaction history. The required format is `YYYY-MM-DD`. The system processes records up to 90 days from this date.|Required|66.0|
|`transactionTypes`|String[]|List of transaction types to include in the statement. If you don’t specify a value or the value is empty, all transaction types are included. Valid values are `All`, `CreditMemo`, `DebitMemo`, `Invoice`, `Payment`, or `Refund`.|Optional|66.0|

Example:


```nolang
{"Invoice": ["field1", "field2"], "Account": {"base": ["field1"], "associated": ["field2"]}}
```

