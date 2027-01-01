---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc69b2058b2bc05282acc62967d64bf10a340519bdcb50735c09c80758e7f537
title: New and Changed Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_rn_new_changed_objects_242.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_rn_new_changed_objects_242.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14b371b2f8f6404e4fade43be5a5861cf624e9f743a269a9ca92a4fa7cc0c169
description: Here are the new data objects to use instead of the existing data objects in the managed package.
products:
  - Education
release: "264"
---
# New and Changed Objects

Here are the new data objects to use instead of the existing data objects in the managed package.

Map your financial data to the Accounting Subledger data model

Use the new AccountingModelConfig object instead of the abacus\_\_Accounting\_Mapping\_Set\_\_mdt object.

Configure settings for the Accounting Subledger job

Use the new AccountingSettings object instead of the abacus\_\_Ledger\_Entry\_Settings\_\_c object.

View the generated financial transactions records

Use these new and existing fields on the TransactionJournal object instead of the abacus\_\_Ledger\_Entry\_\_c object.

New fields:

- AccountingModelConfigName
- Comment
- CreditAmount
- DebitAmount
- DueDate
- FundAccountRecordIdValue
- FundAccountValue
- GeneralLedgerCode
- IsAccrualJournalEntry
- IsAdjustmentJournalEntry
- IsHistoricalJournalEntry
- IsRelatedJournalEntry
- IsWriteOffJournalEntry
- PaymentDate
- PrimaryRecordIdValue
- SecondaryRecordIdValue

Existing fields:

- BookingDate
- JournalReason
- JournalType
- PaymentMethod

Monitor Accounting Subledger jobs

Use the BatchJob and BatchJobPart objects instead of the AsyncApexJob object.

Review failed Accounting Subledger jobs

Use the BatchJobPartFailedRecord object instead of the abacus\_\_Subledger\_Error\_\_c object.