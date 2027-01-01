---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 031d87ec95cc66ee7fd80322c3e1458493d0432bd26350641d3b5302e1562b16
title: Process Transaction Journals in Batches Using Batch Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/promotion_setup_processing_batch_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_batch_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83bc66a4290dda4d33faf6ef566311b618653c67d44b15964c12202dcb1ad3cd
description: Schedule Loyalty Program Process type Batch Management jobs to process pending Transaction Journal records in manageable batches. Loyalty Program Process type jobs select and process transaction journals based on the filter criteria that you define for the job.
products:
  - Loyalty Management
release: "264"
---
# Process Transaction Journals in Batches Using Batch Management

Schedule Loyalty Program Process type Batch Management jobs to process pending Transaction Journal records in manageable batches. Loyalty Program Process type jobs select and process transaction journals based on the filter criteria that you define for the job.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25454e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25454e70 ">To create a loyalty program process parameter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25454e70 ">System Administrator</td>

          </tr>
        </tbody>
      </table>

A Loyalty Program Process type job automatically processes transaction journals using the Loyalty Program Process record whose journal type and subtype match the Transaction Journal record. You can set up one job to process both Accrual and Redemption type transaction journals.

1. From Setup, in the Quick Find box, enter Batch Management, and then select **Batch Management**.
2. Click **New**.
3. While defining your batch job, select these values to create the batch job for processing transaction journals using loyalty program processes:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d25454e123-option" id="d25454e127">Process Type</th><td style="vertical-align:top;" headers="d25454e123-desc d25454e127">Loyalty Program Process</td></tr><tr class=""><th style="vertical-align:top;" headers="d25454e123-option" id="d25454e136">Execution Process</th><td style="vertical-align:top;" headers="d25454e123-desc d25454e136">Transaction Journals</td></tr></tbody></table>
4. Click **Next**.
5. Create a filter criteria to decide which transaction journals are processed by the job.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)
    
    Tip We recommend that you add at least two filter criteria to ensure that only these Transaction Journal records are processed:
    
    - Records in the Pending status
    - Records of the Accrual and Redemption journal type
6. Save your changes.

After you activate your batch job, schedule the Batch Management job using Flows.