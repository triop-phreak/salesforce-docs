---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dde3df4dd86d5be15186d70ab6eceb0bc83b99a7238ef32305917748aa24572
title: Billing Advanced Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_advanced_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_advanced_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ef50e2b2442b1b184f7485ec90aabfd2962759a1e1b9057a00a6d267fc8e58d
description: Billing Advanced Features extend standard billing capabilities to support complex and specialized billing scenarios in insurance operations.
products:
  - Insurance
release: "264"
---
# Billing Advanced Features

Billing Advanced Features extend standard billing capabilities to support complex and specialized billing scenarios in insurance operations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

- **[Manage Billing Documents and Delivery](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_documents_delivery.htm&release=264.0.0&type=5)**  
    Turn on the generation and email delivery of invoice documents. Manage the document template and email template that are used to generate and email invoice documents.
- **[Configure Accounting Subledger for Accounts Receivables](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_accounting_subledger_accounts_receivables.htm&release=264.0.0&type=5)**  
    Set up a chart of accounts for your legal entities, assign appropriate general ledger accounts to transaction journals, and automatically create dual transaction journals for your billing transactions.
- **[Create General Ledger Accounts](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_general_ledger_accounts.htm&release=264.0.0&type=5)**  
    Set up a chart of accounts for your organization's legal entities by creating general ledger accounts. Use these accounts to categorize your billing transactions by accounting type and report them in your company’s financial statements.
- **[Create General Ledger Account Assignment Rules](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_assignment_rules.htm&release=264.0.0&type=5)**  
    General Ledger Account Assignment Rules determine how transaction journals are posted to the correct general ledger (GL) accounts. These rules define when a journal entry is created, which transaction amount is used, and which debit and credit accounts are assigned based on configurable criteria.
- **[Create Dual Transaction Journals](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_dual_transaction_journals.htm&release=264.0.0&type=5)**  
    Automatically generate dual transaction journals that represent a credit entry and a debit entry, based on the configuration for the transaction type in the General Ledger Account Assignment Rule record. Integrate these transaction journals with any accounting system of your choice to prepare your financial statements such as balance sheets and profit and loss statements.