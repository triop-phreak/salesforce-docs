---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e47ff08a7ceacc405e3f1536062380d52dd86dcd4a22208f689e983440683fe
title: Rules Application
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-rules-application-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-rules-application-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb8a991b69cef86102e02fec88e7d6528322777cabbdc26ab95cd8c2c20b79b8
products:
  - Revenue Cloud
---

# Rules Application

Output representation of the details of rules application.

## JSON Example

This example shows the rules application response.


```nolang
{
  "isSuccess": true,
  "rulesApplicationSummary": {
    "fetchedPaymentsCount": 250,
    "fetchedCreditMemosCount": 250,
    "totalPaymentApplications": 250,
    "totalCreditMemoApplications": 200,
    "areAllInvoicesConsidered": true
  },
  "appliedRules": [
    "Match ID",
    "Match Balance"
  ],
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the rules are applied (`true`) or not (`false`).|Big, 66.0|66.0|
|`rulesApplication​Summary`|[Rules Application Summary](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-rules-application-summary-output.md)|Summary of the application rule. This includes the number of payments and credit memos for the account, the total number of payments and credit memos that are applied to invoices, and whether all invoices for an account are considered (`true`) or not (`false`).|Big, 66.0|66.0|
|`applied​Rules`|String[]|Rules that were applied. Valid values are `Match ID`, `Match Balance`, `Prioritize Highest Balance Invoices`, or `Prioritize Oldest Invoices`.|Big, 66.0|66.0|
|`errors`|[Rules Application Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-rules-application-error-output.md)[]|Details of the errors if the API request was unsuccessful.|Big, 66.0|66.0|

