---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 501e91e783bfe5ea45a66ec373a8a154a0922fd7d1f16d3f4c91f1fd22002f0a
title: Accounting Subledger Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/accounting_subledger_release_notes_242.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.accounting_subledger_release_notes_242.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ced3f2428c265d0b993280758204a445169c45be6dd375283feca3002abf0331
description: Spring ’23 brings a fresh start for Accounting Subledger, as it’s now built on the Salesforce platform, and designed to work with any Salesforce product. The next-generation Accounting Subledger draws the power of Salesforce to consolidate data between Salesforce CRM and your accounting system. This consolidation helps you manage your accounting department and understand how and where funds are received, paid, and allocated, with unparalleled performance.
products:
  - Education
release: "264"
---
# Accounting Subledger Release Notes

Spring ’23 brings a fresh start for Accounting Subledger, as it’s now built on the Salesforce platform, and designed to work with any Salesforce product. The next-generation Accounting Subledger draws the power of Salesforce to consolidate data between Salesforce CRM and your accounting system. This consolidation helps you manage your accounting department and understand how and where funds are received, paid, and allocated, with unparalleled performance.

- **[Set Up Accounting Sets](https://help.salesforce.com/s/articleView?id=sfdo.asl_rn_set_up_accounting_sets_242.htm&release=264.0.0&type=5)**  
    Map your financial data to the Accounting Subledger data model using accounting sets, and configure settings for each set to generate transaction journal records. Specify which objects—standard or custom—and fields store your source data and how to generate transaction journal records from it. Accounting sets support from one to four objects, including the Fund Account object. Each accounting set represents a set of financial data, such as revenue from gifts or expenses from fees.
- **[Run Accounting Subledger Jobs](https://help.salesforce.com/s/articleView?id=sfdo.asl_rn_run_asl_jobs_242.htm&release=264.0.0&type=5)**  
    Configure and run Accounting Subledger jobs to generate transaction journal records. Choose which source records to process based on their ​​record date or record type. When the job runs, monitor its execution and identify errors in the Data Manager app or on the Monitor Workflow Services page in Setup. Specify when to run the Accounting Subledger job by using Flow Builder, or run it manually with the Subledger Job flow.
- **[Generate Debits and Credits](https://help.salesforce.com/s/articleView?id=sfdo.asl_rn_generate_debits_credits_242.htm&release=264.0.0&type=5)**  
    Configure Accounting Subledger to format transaction journal records for single or double entry accounting, with separate fields for debit amounts and credit amounts.
- **[Generate Revenue and Expenses](https://help.salesforce.com/s/articleView?id=sfdo.asl_rn_generate_rev_exp_242.htm&release=264.0.0&type=5)**  
    Choose what type of accounting information—revenue or expense—to generate for tracking incoming and outgoing funds.
- **[Assign General Ledger Codes](https://help.salesforce.com/s/articleView?id=sfdo.asl_rn_assign_gl_codes_242.htm&release=264.0.0&type=5)**  
    Include general ledger (GL) codes in debit and credit transaction journal records to identify specific fund accounts.
- **[View Transaction Journal Records](https://help.salesforce.com/s/articleView?id=sfdo.asl_rn_view_tj_records_242.htm&release=264.0.0&type=5)**  
    After the Accounting Subledger job runs, view the generated financial transactions on the Transaction Journal object in a format optimized for export to your accounting system. Transaction journal records include multiple fields to help you understand the generated data related to your financial transactions. Accounting Subledger creates transaction journal records automatically for new or changed CRM financial records.
- **[New and Changed Objects](https://help.salesforce.com/s/articleView?id=sfdo.asl_rn_new_changed_objects_242.htm&release=264.0.0&type=5)**  
    Here are the new data objects to use instead of the existing data objects in the managed package.