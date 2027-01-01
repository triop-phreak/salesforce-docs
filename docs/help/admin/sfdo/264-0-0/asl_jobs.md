---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7436dc16cdbc09a9e7526a11c134234bb253f7eba3dc9ff8fb308d9f5cacaaf
title: Accounting Subledger Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05a41d233d4eb1edb5a1da11d7b539d9ec072af44a2a2c66e39e9a42dc9d74e6
description: Accounting Subledger jobs generate transaction journal records. Configure and run these jobs manually or on a defined schedule.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Accounting Subledger Jobs

Accounting Subledger jobs generate transaction journal records. Configure and run these jobs manually or on a defined schedule.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_note.png)

Note Starting in March 2023, Salesforce offers Accounting Subledger built on the core Salesforce platform. This article provides information about that product. For information about the managed packaged version of Accounting Subledger, see [Accounting Subledger Legacy Documentation](https://sfdo-docs.s3.us-west-2.amazonaws.com/Accounting_Subledger_Legacy_Documentation.pdf). If you're not sure which version your institution uses, check with your Salesforce administrator.

- **[Accounting Subledger Job Inputs and Impacts](https://help.salesforce.com/s/articleView?id=sfdo.asl_inputs_impacts.htm&release=264.0.0&type=5)**  
    Choose which source records to consider in Accounting Subledger jobs using eligibility criteria and filters. When the job runs, monitor its execution and identify errors.
- **[Enable Transaction Journal Creation](https://help.salesforce.com/s/articleView?id=sfdo.asl_enable_transaction_journal_creation.htm&release=264.0.0&type=5)**  
    After you configure accounting sets and complete all of the other requirements, turn on transaction journal creation.
- **[Schedule Accounting Subledger Jobs With Flow Builder](https://help.salesforce.com/s/articleView?id=sfdo.asl_schedule_jobs_flows.htm&release=264.0.0&type=5)**  
    Specify when to run the Accounting Subledger job to generate transaction journal records.
- **[Considerations for Scheduling Accounting Subledger Jobs](https://help.salesforce.com/s/articleView?id=sfdo.considerations_for_scheduling_accounting_subledger_jobs.htm&release=264.0.0&type=5)**  
    Evaluate your transactions and data needs to determine when to run Accounting jobs.
- **[Run Accounting Subledger Jobs Manually](https://help.salesforce.com/s/articleView?id=sfdo.asl_run_jobs_manually.htm&release=264.0.0&type=5)**  
    Generate transaction journal records on-demand by running the Subledger Job flow.