---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d238eb3aa032fd3bbee15cbb29edd9f110484e205ad890584744b8391b774854
title: Accounting in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_financial_accounting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_financial_accounting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d16cf75447bc5b3549cce13a383e9b567a5886672c7bd5075309e15befacbd21
description: Streamline the financial accounting process for your organization with accounting periods for legal entities, chart of accounts, journal entries for your billing transactions, and by capturing transaction amounts in corporate currency.
products:
  - Revenue Cloud
release: "264"
---
# Accounting in Revenue Cloud

Streamline the financial accounting process for your organization with accounting periods for legal entities, chart of accounts, journal entries for your billing transactions, and by capturing transaction amounts in corporate currency.

- **[Financial Accounting Data Model in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.billing_data_model_financial_accounting.htm&release=264.0.0&type=5)**  
    The Financial Accounting data model depicts the objects and their relationships to record and manage the financial accounting process for Invoice, Credit Memo, Payment, and Refund records. This process includes defining accounting periods, setting up a chart of accounts, and creating dual journal entries for your legal entities.
- **[Set Up Financial Accounting Features](https://help.salesforce.com/s/articleView?id=ind.billing_setup_financial_accounting_features.htm&release=264.0.0&type=5)**  
    Make sure that every billing transaction is compliant with double-entry accounting principles by automatically generating dual transaction journals, each containing both a credit and a debit entry to maintain balanced records. Select a default Data Processing Engine definition that's run to close legal entity accounting periods when your Billing operations user initiates their closure. Set up Billing to show transaction amounts in both the transactional currency and your corporate currency.
- **[Legal Entities](https://help.salesforce.com/s/articleView?id=ind.billing_legal_entities_manage.htm&release=264.0.0&type=5)**  
    A legal entity defines how your organization is structured. In Revenue Cloud, you can create multiple legal entities, which define the billing and tax information for an order product. If you have customers and business segments in different tax locations, use multiple legal entities to govern the use of tax treatments, billing treatments, finance periods, and finance books.
- **[Manage Accounting Periods in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.billing_accounting_periods.htm&release=264.0.0&type=5)**  
    Accounting periods help your company organize and monitor financial performance by defining specific time frames for business reports. Ensure accurate financial reporting and streamlined record-keeping by associating billing transactions to legal entity accounting periods.
- **[Manage Chart of Accounts and Transaction Journals in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger.htm&release=264.0.0&type=5)**  
    Set up a chart of accounts for your legal entities by creating general ledger accounts. Assign appropriate general ledger accounts to transaction journals by setting up general ledger account assignment rules. Automatically generate dual transaction journals based on the configuration for the billing transaction type and criteria in the general ledger account assignment rule.
- **[Foreign Exchange Realized Gains and Losses](https://help.salesforce.com/s/articleView?id=ind.billing_foreign_exchange_realized_gains_and_losses.htm&release=264.0.0&type=5)**  
    Automatically create dual transaction journals for foreign exchange gains or losses when payments and credit memos are created and applied to invoices. The invoices can be fully or partially settled. Foreign exchange gains and losses transaction journals help with income statements during corporate accounting, which ensures accurate measurement of financial performance.
- **[Legal Entity Accounting Periods Closure and Reopening](https://help.salesforce.com/s/articleView?id=ind.billing_legal_entity_accounting_periods_close_and_reopen.htm&release=264.0.0&type=5)**  
    Close legal entity accounting periods and accounting periods after their duration ends to maintain data integrity. Reopen legal entity accounting periods to reconcile receivable transactions.
- **[Capture Transaction Amounts in Multiple Currencies](https://help.salesforce.com/s/articleView?id=ind.billing_transaction_amounts_corporate_currency.htm&release=264.0.0&type=5)**  
    Manage multi-currency billing transactions by viewing amounts in transactional currency, functional currency, and corporate currency.