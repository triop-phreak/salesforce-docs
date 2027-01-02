---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e1c8b3dd4ab81cb123ccab18d265733edbdd052edd0d0d133dc512cb08f6577
title: Rules Application Summary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-rules-application-summary-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-rules-application-summary-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c768cedd03f0b5e4e0dc73f378f4be14b01b6d581c1b4b4ea13d498fafe867d
products:
  - Revenue Cloud
---

# Rules Application Summary

Output representation of the summary of the application rule. This includes the number of payments and credit memos for the account, the total number of payments and credit memos that's applied to invoices, and whether all invoices for an account are considered (true) or not (false).

## JSON Example

This example shows the rules application summary.


```nolang
{
  "rulesApplicationSummary": {
    "fetchedPaymentsCount": 5,
    "fetchedCreditMemosCount": 2,
    "totalPaymentApplications": 3,
    "totalCreditMemoApplications": 1,
    "areAllInvoicesConsidered": true
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`fetched​Payments​Count`|Integer|Total number of payments related to the account.|Big, 66.0|66.0|
|`fetchedCredit​Memos​Count`|Integer|Total number of credit memos or credit memo lines related to the account.|Big, 66.0|66.0|
|`totalPayment​Applications`|Integer|Total number of payments that are applied to the invoices or invoice lines.|Big, 66.0|66.0|
|`totalCredit​Memo​Applications`|Integer|Total number of credit memos that are applied to the invoice or invoice lines.|Big, 66.0|66.0|
|`areAll​Invoices​Considered`|Boolean|Indicates whether all invoices are considered (`true`) or not (`false`).|Big, 66.0|66.0|

