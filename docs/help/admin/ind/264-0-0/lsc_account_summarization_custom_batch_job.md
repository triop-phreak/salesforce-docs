---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b88fbbf138da7ac22397dc84cdd3a34ccb4493950a973d66cf915f15633c754
title: Customize the Batch Job for Summarizing Provider Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_summarization_custom_batch_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_custom_batch_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ae70a50f6c5329fc63ba7ac1ebf3080add6cdf018290ce0d7f3314396ec712f
description: The Summarize Provider Accounts batch job summarizes the active provider accounts in bulk at regular intervals. Customize the batch size, criteria, and retry count and interval.
products:
  - Life Sciences
release: "264"
---
# Customize the Batch Job for Summarizing Provider Accounts

The Summarize Provider Accounts batch job summarizes the active provider accounts in bulk at regular intervals. Customize the batch size, criteria, and retry count and interval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d233174e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233174e60 ">To use Account Summarization:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233174e60 ">
              <p>Life Science Commercial Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access Life Sciences
                Customer Engagement Agentforce</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233174e60 ">To create a batch job:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233174e60 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note For large number of records, make sure that the batch job operates within the specified [execution limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm).

1. From Setup, in the Quick Find box, enter and select **Batch Management**.
2. Click **New** and enter a name for the batch job.
    
    The API name is automatically populated.
3. For the process type, select **Flow**.
4. For Execution Process, enter prvd\_sum\_\_ProviderSummarization.
5. For Group, enter Provider Summarization.
6. Specify the batch size, retry count, and retry interval.
7. For the flow input variable, select **accountId**.
8. For the object that you want to run the batch job for, select **Account**.
9. Add criteria to run the batch job.
10. Save your changes.
11. Activate the batch job.

Make sure you associate the custom batch job with the Run Account Summarization Batch Job schedule-triggered flow.

#### See Also

- [Create a Batch Job](https://help.salesforce.com/s/articleView?id=ind.task_create_batch_job.htm&type=5&language=en_US)
- [Execution Governors and Limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm)