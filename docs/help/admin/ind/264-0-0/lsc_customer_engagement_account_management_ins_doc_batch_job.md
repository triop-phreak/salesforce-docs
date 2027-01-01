---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 979614e1241d9aa817c0acf97c9d07de402a6c0fad6cecc308d8a4989ba48fe8
title: Institution Doctor Account Batch Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_account_management_ins_doc_batch_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_account_management_ins_doc_batch_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 134646ce1809e621af246c7a6c53b6d6cabecd8f6cf1be35e2336c39e9735b6e
description: Batch jobs are automated processes designed to manage Institution Doctor accounts efficiently. Make sure that all Institution Doctor accounts are valid by either triggering the batch job immediately or scheduling it for later.
products:
  - Life Sciences
release: "264"
---
# Institution Doctor Account Batch Jobs

Batch jobs are automated processes designed to manage Institution Doctor accounts efficiently. Make sure that all Institution Doctor accounts are valid by either triggering the batch job immediately or scheduling it for later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

You can find the jobs in the Admin Console in the Account Management section. For more information on how to run or schedule a job, see [Run Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_run_batch_job.htm&type=5&language=en_US).

 
| Job Name | Description |
| --- | --- |
| Process Expired Provider Affiliations | Identifies expired provider affiliation records and deactivates the associated Institution Doctor account records. |