---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05d4592ae049d40b62e0403755609ac68535dc4aec1053b9bd4ec67521e3707d
title: View Pricing Adjustment Batch Job Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_view_pricing_adjustment_batch_job_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_view_pricing_adjustment_batch_job_logs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd24ef071141661d1192d2efa4e91df1ccf8e3ebbbfe91752f8972d6a5ecc93a
description: After your pricing adjustment batch job record is created, you can check the status and details of the job. If your batch job has failed or partially failed, you can review the generated logs to find out the reason for the failure.
products:
  - Revenue Cloud
release: "264"
---
# View Pricing Adjustment Batch Job Logs

After your pricing adjustment batch job record is created, you can check the status and details of the job. If your batch job has failed or partially failed, you can review the generated logs to find out the reason for the failure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d154282e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154282e41 ">To view pricing adjustment batch job logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154282e41 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, find and select **Pricing Adjustment Batch Jobs**.
2. Select the pricing adjustment batch job record you want to check.
3. The Related tab shows Pricing Adjustment Batch Job Log with details of incomplete or failed batch jobs.
    
    You see logs only if a batch job fails or is partially completed. No logs are created for a successful batch job.