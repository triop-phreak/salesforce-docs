---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a1601f946325c5102fe59570db29d3a7ddf2d147c7d3f056b48f0b3dcea88cd
title: Set Up a Scheduled Apex Job for Bulk Renewals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_a_scheduled_apex_job_for_bulk_renewals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_a_scheduled_apex_job_for_bulk_renewals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bda4bcb23dea90015aa27e62b2a5e059ac36b89b681184c9c1b68d637e8b9fce
description: Create a job that references the RenewContractBatchJobScheduler Apex class and runs on a schedule that aligns with your renewal dates.
products:
  - Insurance
release: "264"
---
# Set Up a Scheduled Apex Job for Bulk Renewals

Create a job that references the RenewContractBatchJobScheduler Apex class and runs on a schedule that aligns with your renewal dates.

1. From Setup, enter Apex Classes in the Quick Find box, select **Apex Classes**, then click **Schedule Apex**.
2. Enter the following values:
    
    - Job Name: <ADescriptiveJobName>
    - Apex Class: RenewContractBatchJobScheduler
    - Schedule Apex Execution: Enter a batch job schedule that makes sense based on the needs of your renewal dates.
3. Click **Save**.