---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 399b389875d106b90b23372e04d03ff7b0144b93d4a7dfcbcc8425c164b603ed
title: Credit Points to Members Using Accrual Process (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_an_accrual_process_to_reward_points.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_an_accrual_process_to_reward_points.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de2da858c7e9ed33861d920cd0f80e93d672341a550b59d8f39a276ab4307de5
description: For example, admins of an airline can set up an accrual job to credit points to loyalty program members based on the class of ticket purchased.
products:
  - Loyalty Management
release: "264"
---
# Credit Points to Members Using Accrual Process (Example)

For example, admins of an airline can set up an accrual job to credit points to loyalty program members based on the class of ticket purchased.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

- **[Create a Flow to Credit Points to Members](https://help.salesforce.com/s/articleView?id=xcloud.create_accrual_flow.htm&release=264.0.0&type=5)**  
    For example, admins of an airline can set up a batch job to credit points to loyalty program members based on the class of ticket purchased or promotion.
- **[Create a Batch Job to Process Transaction Journals](https://help.salesforce.com/s/articleView?id=xcloud.create_a_batch_job_to_process_transaction_journals.htm&release=264.0.0&type=5)**  
    After setting up the flow to credit points to loyalty program members, create a batch job to process the flow. This batch job only processes transaction journal records that are in pending status.
- **[Schedule the Batch Job to Run](https://help.salesforce.com/s/articleView?id=xcloud.schedule_the_batch_job_to_run.htm&release=264.0.0&type=5)**  
    Now that the Process Transaction Journals batch job is created, create a scheduled flow to run this batch job. The batch job processes the Credit Points to Members flow.