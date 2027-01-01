---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c1bfb5599561c9c076c799829d7e90ed1c7810fb9b7a693c0112413fbdcd345
title: "Example: Chart of Accounts and Dual Journal Entries"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_general_ledger_usecase.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_usecase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e209e610ccd99988e05b4f2a17ce563e0f211a5f3c131f1f60ade9407b984113
description: Explore an example to understand how chart of accounts are set up and how dual transaction journals are created based on the configured general ledger accounts and account assignment rules.
products:
  - Revenue Cloud
release: "264"
---
# Example: Chart of Accounts and Dual Journal Entries

Explore an example to understand how chart of accounts are set up and how dual transaction journals are created based on the configured general ledger accounts and account assignment rules.

## Chart of Accounts

SmartBytes is a large enterprise company with multiple legal entities. Their Accounting admin creates general ledger accounts for all legal entities, and then creates a list view similar to a chart of accounts for each legal entity.

![General ledger accounts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_gla_list.png)

Notice that the admin defines the accounting codes clearly to easily differentiate the general ledger accounts.

## Dual Transaction Journals

SmartBytes provides high-tech services to their customers in Europe. Their accounting team wants to create transaction journals automatically as soon as each ‌invoice line is posted, for these rules:

- Recognize 80% of the charge amount towards accounts receivable, and the remaining 20% towards commissions.
- Recognize 100% of tax amount towards sales tax liabilities.

To achieve this, the Billing admin enables the Create Transaction Journals for Transactions feature and the Accounts Receivables admin configures a general ledger account assignment rule with filter criteria and general ledger journal entry rules.

The Accounts Receivables admin configures the rule with these details.

- Transaction Type: Invoice Line
- Legal Entity: Europe
- Priority: 1

To apply this rule, the admin defines these filter criteria.

- Product: Software
- Invoice Status: Posted

To use the charge amount for transaction journals, the admin defines these general ledger journal entry rules with a percentage split of 80 and 20.

- General Ledger Journal Entry Rule 1:
    - Debit General Ledger Account: 01-100-1002 Accounts Receivable
    - Credit General Ledger Account: 01-200-2001 Deferred Revenue
    - Transaction Amount Field: Charge Amount
    - Percentage: 80
- General Ledger Journal Entry Rule 2:
    - Debit General Ledger Account: 01-100-1012 Commissions
    - Credit General Ledger Account: 01-200-2001 Deferred Revenue
    - Transaction Amount Field: Charge Amount
    - Percentage: 20

To use the tax amount for transaction journals, the admin defines another general ledger journal entry rule.

General Ledger Journal Entry Rule 3:

- Debit General Ledger Account: 01-100-1002 Accounts Receivable
- Credit General Ledger Account: 01-200-2010 Sales Tax Liabilities
- Transaction Amount Field: Tax Amount
- Percentage: 100

![General ledger account assignment rule record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_glaar_record1.png)

When the general ledger account assignment rule is activated, one General Ledger Account Assignment Rule record, two Billing Batch Filter Criteria records, and three General Ledger Journal Entry Rule records are created immediately.

![General ledger account assignment rule related list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_glaar_related_list1.png)

As soon as invoice lines are posted, four transaction journals are created based on the charge amount and two transaction journals are created based on the tax amount for each invoice line.

- A transaction journal is created for the 01-100-1002 Accounts Receivable account with 80% of invoice’s charge amount as the debit amount.
- A transaction journal is created for the 01-200-2001 Deferred Revenue account with 80% of invoice’s charge amount as the credit amount.
- A transaction journal is created for the 01-100-1012 Commissions account with 20% of invoice’s charge amount as the debit amount.
- A transaction journal is created for the 01-200-2001 Deferred Revenue account with 20% of invoice’s charge amount as the credit amount.
- A transaction journal is created for the 01-100-1002 Accounts Receivable account with 100% of invoice’s tax amount as the debit amount.
- A transaction journal is created for the 01-200-2010 Sales Tax Liabilities account with 100% of invoice’s total tax amount as the credit amount.

![Transaction journals](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_glaar_transaction_journal1.png)

#### See Also

- [Create General Ledger Account Assignment Rules](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_account_assignment_rules_create.htm&release=264.0.0&type=5 "Define general ledger account assignment rules that assign the correct general ledger accounts to credit and debit transaction journal entries.")
- [Set Up Financial Accounting Features](https://help.salesforce.com/s/articleView?id=ind.billing_setup_financial_accounting_features.htm&release=264.0.0&type=5 "Make sure that every billing transaction is compliant with double-entry accounting principles by automatically generating dual transaction journals, each containing both a credit and a debit entry to maintain balanced records. Select a default Data Processing Engine definition that's run to close legal entity accounting periods when your Billing operations user initiates their closure. Set up Billing to show transaction amounts in both the transactional currency and your corporate currency.")