---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45d7938058c9aa57bedc2290ebcc4ecc81ebd87d187871885445beceb3d61735
title: Batch Jobs for Medical Inquiries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_inquiries_batch_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_batch_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df5af1d8cb4c17b9be6663d4beda51fc30a64c7aa20101b5c25062e9139464d5
description: Batch jobs are automated processes designed to share and manage multiple medical inquiry records consistently and efficiently. Save time, reduce the risk of manual errors, and maintain the integrity and reliability of inquiry data by using the MIRF Share Management job.
products:
  - Life Sciences
release: "264"
---
# Batch Jobs for Medical Inquiries

Batch jobs are automated processes designed to share and manage multiple medical inquiry records consistently and efficiently. Save time, reduce the risk of manual errors, and maintain the integrity and reliability of inquiry data by using the MIRF Share Management job.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

You can find the job under Territories in the Admin Console. Depending on your business needs, you can either trigger the job immediately or schedule it for later. For more information on how to run or schedule a job, see [Run Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_run_batch_job.htm&type=5&language=en_US).

| Job NAME | Description |
| --- | --- |
| MIRF Share Management | Shares all inquiry records within a territory to all sales representatives under that territory. Run this job after the Align Account to Territory job. |

#### See Also

- [_Salesforce Help_: Create and Submit a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_inquiry.htm&type=5&language=en_US)
- [_Salesforce Help_: Review and Respond to a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_respond_inquiry.htm&type=5&language=en_US)