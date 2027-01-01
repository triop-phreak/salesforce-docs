---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f48bef8ef78258eee353ed10cd32ac84c786bf58f48985abd85bae51048514d8
title: Generated Statement Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_account_statement_pdf_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_account_statement_pdf_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca2e5d62ba1f1f86984089df9da677b69ba083aeb241857ee198fbdddaffa564
description: The generated account statement PDF groups billing data into an account summary, transaction history, and balance due. The statement period filters transaction history, while the summary and balance due reflect balances as of the statement generation date.
products:
  - Revenue Cloud
release: "264"
---
# Generated Statement Details

The generated account statement PDF groups billing data into an account summary, transaction history, and balance due. The statement period filters transaction history, while the summary and balance due reflect balances as of the statement generation date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

## Account Summary

The account summary shows the primary account’s current financial position, calculated as of the statement generation date. It includes all transactions regardless of the selected statement period, and amounts appear in the primary account currency.

## Transaction History

The transaction history lists billing transactions for the selected accounts within the statement period. It includes only posted transactions with transaction dates that fall within the defined date range.

Transactions must belong to the selected accounts and match the selected transaction types. The section includes invoices, credit memos, debit memos, payments, and refunds, grouped by account. Amounts are in their original currency.

## Balance Due

The balance due section shows the total outstanding balance for the primary account as of the statement generation date.

## Key Behaviors and Considerations

The statement period determines which transactions appear in transaction history. The account summary and balance due reflect the current balance as of the statement generation date, not a historical balance as of the statement end date. The system includes only posted transactions.