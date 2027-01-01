---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47a196f18f3a8458661e716283140179564d4a6c3b224694a4a79cfdc5ad9c39
title: Manage Chart of Accounts and Transaction Journals in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_general_ledger.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b30dd026d0765e6536aaf339f38b18ca65577b74e703afc46961c312d89d5f89
description: Set up a chart of accounts for your legal entities by creating general ledger accounts. Assign appropriate general ledger accounts to transaction journals by setting up general ledger account assignment rules. Automatically generate dual transaction journals based on the configuration for the billing transaction type and criteria in the general ledger account assignment rule.
products:
  - Revenue Cloud
release: "264"
---
# Manage Chart of Accounts and Transaction Journals in Revenue Cloud

Set up a chart of accounts for your legal entities by creating general ledger accounts. Assign appropriate general ledger accounts to transaction journals by setting up general ledger account assignment rules. Automatically generate dual transaction journals based on the configuration for the billing transaction type and criteria in the general ledger account assignment rule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

- **[What are Chart of Accounts and Dual Journal Entries?](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_accounts_explain.htm&release=264.0.0&type=5)**  
    Financial accounting provides a structured framework for recording, summarizing, and reporting an organization's financial transactions. The chart of accounts and the principle of dual journal entries are two fundamental concepts of this framework.
- **[Create General Ledger Accounts](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_accounts_create.htm&release=264.0.0&type=5)**  
    Set up a chart of accounts for your organization's legal entities by creating general ledger accounts. Use these accounts to categorize your billing transactions by accounting type and report them in your company’s financial statements.
- **[General Ledger Account Assignment Rules and Related Records](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_account_assignment_rules_and_criteria.htm&release=264.0.0&type=5)**  
    Define rules to assign accurate general ledger accounts to transaction journals and establish criteria for which these rules must apply to. Define multiple journal entry rules for a billing transaction with a specified criteria from a single user interface.
- **[Automatic Creation of Dual Transaction Journals](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_results.htm&release=264.0.0&type=5)**  
    Automatically generate dual transaction journals, that represent a credit entry and a debit entry, based on the configuration for the transaction type in the General Ledger Account Assignment Rule record. Integrate these transaction journals with any accounting system of your choice to prepare your financial statements such as balance sheets, and profit and loss statements.
- **[Reconcile Failed Transaction Journals](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_reconcile.htm&release=264.0.0&type=5)**  
    When Billing fails to create transaction journals, generate them from the details saved in Revenue Transaction Error Log (RTEL) records by running a custom Apex class.
- **[Example: Chart of Accounts and Dual Journal Entries](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_usecase.htm&release=264.0.0&type=5)**  
    Explore an example to understand how chart of accounts are set up and how dual transaction journals are created based on the configured general ledger accounts and account assignment rules.
- **[Create General Ledger Accounting Period Summary Manually](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_accounting_period_summary_create.htm&release=264.0.0&type=5)**  
    General Ledger Accounting Period Summary records are automatically created when the Create General Ledger Accounting Period Summary Records for Multiple Currencies or the Create General Ledger Accounting Period Summary Records data processing engine runs during legal entity accounting period closure. You can create them manually as well. General ledger accounting period summaries are created to capture the opening balance and closing balance for general ledger accounts of a legal entity accounting period.