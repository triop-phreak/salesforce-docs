---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccb7be0a9b78a3c95aa90907b021c7d6d1ab7ab07fd1f55c8bbfed788f1b3109
title: Troubleshoot Issues with Transaction Journal Record Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_troubleshoot_transaction_journal_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_troubleshoot_transaction_journal_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e0a46dc872503a590efec078b81d7b92796267ee9a20ef54c3744b7db034d60
description: To troubleshoot challenges with the creation of transaction journal records in Accounting Subledger, check your org setup and subledger job.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Troubleshoot Issues with Transaction Journal Record Creation

To troubleshoot challenges with the creation of transaction journal records in Accounting Subledger, check your org setup and subledger job.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_note.png)

Note Accounting Subledger doesn’t support manual creation of transaction journal records.

## Check Your Basic Setup

If you're having problems with the creation of transaction journal records, try these troubleshooting tips.

- Make sure that your org has the required Accounting Subledger licenses.
- Assign the appropriate permission set to the Admin user, including the Data Pipelines Base User, Manage Accounting Subledger, and Run Accounting Subledger Job permission sets.
- Assign the appropriate feature permission set, such as Fundraising Access or Grantmaking Manager permission set, to the Integration User.
- Set field-level security for all fields on the objects that are used in your Accounting Set for the Analytics Cloud Integration User and Admin profiles.
- Enable Transaction Journal Creation in Accounting Settings.
- Make sure that you can create and activate an Accounting Set.
- Enable Data Pipelines in your org.
- Verify that the client's data in the org matches the Accounting Set configuration.

## No Transaction Journal Created After a Subledger Job Run

If a subledger job finishes but doesn't create a transaction journal record, try these steps.

- Remove any filter criteria in the accounting set and then run the subledger job again.
- Create a simple accounting set with a single-object model, for example, by using only the Opportunity object. Deactivate all other accounting sets and run the subledger job with only this accounting set. If the transaction journal record is created, then it's possible that there's something wrong with the configuration of your accounting set.
- Create and run a simple Data Processing Engine (DPE) definition. Accounting Subledger relies on DPE to process data and create transaction journal records. If the DPE job fails, check DPE for potential issues.

See Also:

- [Accounting Subledger Basics](https://help.salesforce.com/s/articleView?id=sfdo.asl_basics.htm&release=264.0.0&type=5 "Prepare consistent gift revenue and payment data for fundraising and finance services.")
- [Accounting Subledger Setup](https://help.salesforce.com/s/articleView?id=sfdo.asl_setup.htm&release=264.0.0&type=5 "Before configuring and running Accounting Subledger, complete the required setup tasks.")
- [Enable Transaction Journal Creation](https://help.salesforce.com/s/articleView?id=sfdo.asl_enable_transaction_journal_creation.htm&release=264.0.0&type=5 "After you configure accounting sets and complete all of the other requirements, turn on transaction journal creation.")
- [Accounting Subledger Limitations](https://help.salesforce.com/s/articleView?id=sfdo.asl_limitations.htm&release=264.0.0&type=5 "Troubleshoot the limits, limitations, and setup considerations for running Accounting Subledger.")