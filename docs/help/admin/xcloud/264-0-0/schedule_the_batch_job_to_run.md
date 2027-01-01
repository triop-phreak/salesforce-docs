---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ab0561dbf1c92dd63a1009833bcad29d07ee98fb2c9e222c760ec95ef42e4f6
title: Schedule the Batch Job to Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/schedule_the_batch_job_to_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.schedule_the_batch_job_to_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae200eea961dcd5ae010358527479181aad70a261ef5daf08586ac5996476560
description: Now that the Process Transaction Journals batch job is created, create a scheduled flow to run this batch job. The batch job processes the Credit Points to Members flow.
products:
  - Loyalty Management
release: "264"
---
# Schedule the Batch Job to Run

Now that the Process Transaction Journals batch job is created, create a scheduled flow to run this batch job. The batch job processes the Credit Points to Members flow.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Schedule-Triggered Flow**, and click **Next**.
4. Click +.
5. Select **Action**.
6. Select the **Process Transaction Journals** batch job.
7. Name the action as **Update Member Points**.
8. Click **Done**.
9. Click **Set Schedule**.
10. Select the following, and click **Done**.
    - Start Date: March 1, 2021
    - Start Time: 12:00 am
    - Frequency: Weekly
11. Save your changes.
12. Name the flow Run Batch to Update Member Points, and save your changes.
13. Activate the flow.
    
    After the batch job runs, the points are credited to the member and a record is added in the Loyalty Ledger table with the event type as accrual. The expiry date for the points credited is also updated.

After the batch job is run, you can watch its progress on the Monitor Workflow Services page.