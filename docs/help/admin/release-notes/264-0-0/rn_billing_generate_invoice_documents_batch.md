---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b90471e6a563de2593715fc8d47ad570db7650cfe3cdcce653da3106cabb23c8
title: Generate Invoice Documents Automatically During Invoice Batch Runs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing_generate_invoice_documents_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_generate_invoice_documents_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51022b239bbea43317ab266107803d11516d79c6bb7e93f2feb87c1a33bd12a7
description: Create invoice documents automatically as invoices are streamed during a batch run, eliminating the need for a separate document generation step.
products:
  - Cross Cloud
release: "264"
---
# Generate Invoice Documents Automatically During Invoice Batch Runs

Create invoice documents automatically as invoices are streamed during a batch run, eliminating the need for a separate document generation step.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Billing license.

**Who:** To schedule invoice runs, you need the Billing Operations User permission set. To generate invoice documents during a batch run, you need the DocGen User permission set.

**How:** From the App Launcher, find and select **Billing Batch Scheduler**. To modify draft or inactive invoice schedulers, edit the scheduler and select **Generate invoice documents**. You can also create invoice schedulers that include invoice document generation.

#### See Also

- [_Salesforce Help_: Generate Invoices Automatically Based on Billing Schedules](https://help.salesforce.com/s/articleView?id=ind.billing_automate_invoice_run_schedules.htm&language=en_US)