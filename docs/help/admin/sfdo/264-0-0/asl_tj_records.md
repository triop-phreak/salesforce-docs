---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c3c2aa96871c5d6d0a67483ed1affa6c6cbccc892966e1bac4e365306c56242
title: Transaction Journal Records in Accounting Subledger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_tj_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_tj_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ab1f9f8475b5d9ef32096c3de9142fe1f49b684cf0e8abaf8855357c6caa711
description: The Transaction Journal object is the core of Accounting Subledger. It stores your financial transactions in a format optimized for export to your accounting system.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Transaction Journal Records in Accounting Subledger

The Transaction Journal object is the core of Accounting Subledger. It stores your financial transactions in a format optimized for export to your accounting system.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_note.png)

Note Starting in March 2023, Salesforce offers Accounting Subledger built on the core Salesforce platform. This article provides information about that product. For information about the managed packaged version of Accounting Subledger, see [Accounting Subledger Legacy Documentation](https://sfdo-docs.s3.us-west-2.amazonaws.com/Accounting_Subledger_Legacy_Documentation.pdf). If you're not sure which version your institution uses, check with your Salesforce administrator.

- **[Transaction Journal Fields in Accounting Subledger](https://help.salesforce.com/s/articleView?id=sfdo.asl_tj_fields.htm&release=264.0.0&type=5)**  
    The Transaction Journal object includes multiple fields to help you understand the generated data related to your financial transactions. Accounting Subledger creates transaction journal records automatically for new or changed CRM financial records (sometimes called source records in this documentation).
- **[Source Records Eligibility](https://help.salesforce.com/s/articleView?id=sfdo.asl_source_records_eligibility.htm&release=264.0.0&type=5)**  
    Accounting Subledger applies eligibility criteria to select source records to process.
- **[Accounting States and Data Generation](https://help.salesforce.com/s/articleView?id=sfdo.asl_accounting_states_and_data_generation.htm&release=264.0.0&type=5)**  
    Accounting Subledger considers the accounting state of your source data when generating transaction journal records.
- **[Debits and Credits](https://help.salesforce.com/s/articleView?id=sfdo.asl_debits_credits.htm&release=264.0.0&type=5)**  
    Accounting Subledger follows specific definitions to determine debit and credit amount types.
- **[GL Codes](https://help.salesforce.com/s/articleView?id=sfdo.asl_gl_codes.htm&release=264.0.0&type=5)**  
    In an accounting system, each line in a general ledger is assigned an account or a fund account. The GL Code field on the Transaction Journal object identifies each account. We assign GL codes based on accounting set fields.
- **[Revenues and Expenses](https://help.salesforce.com/s/articleView?id=sfdo.asl_revenues_expenses.htm&release=264.0.0&type=5)**  
    After the Accounting Subledger job runs, it generates debit and credit entries differently for revenues and expenses.
- **[Set Up Page Layouts for Transaction Journal Records](https://help.salesforce.com/s/articleView?id=sfdo.asl_page_layouts.htm&release=264.0.0&type=5)**  
    Configure your own page layout for the Transaction Journal object to best fit your users' needs, and assign them to your user profiles.
- **[Payment Methods](https://help.salesforce.com/s/articleView?id=sfdo.asl_tj_payment_method_changes.htm&release=264.0.0&type=5)**  
    Configure payment methods and their impact on transaction journal records.
- **[Cash Flow Grouping](https://help.salesforce.com/s/articleView?id=sfdo.asl_cf_grouping.htm&release=264.0.0&type=5)**  
    Configure how to group transaction journal records. Depending on the type of cash flows, identify them by fund account, or fund account and due date.
- **[Accounting Field Mappings](https://help.salesforce.com/s/articleView?id=sfdo.asl_accounting_field_mappings.htm&release=264.0.0&type=5)**  
    Create accounting field mappings to bring your data to custom fields on transaction journal records.
- **[Troubleshoot Issues with Transaction Journal Record Creation](https://help.salesforce.com/s/articleView?id=sfdo.asl_troubleshoot_transaction_journal_creation.htm&release=264.0.0&type=5)**  
    To troubleshoot challenges with the creation of transaction journal records in Accounting Subledger, check your org setup and subledger job.