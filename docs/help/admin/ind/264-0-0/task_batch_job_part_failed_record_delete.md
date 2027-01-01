---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e384ab9a57f093ef9527666b32143331bcc20ef7a8d4b69fc2762b9481ebee83
title: Delete Batch Job Parts and Failed Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_batch_job_part_failed_record_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_batch_job_part_failed_record_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0ce4dee9da20f96385abe70c996371d2a568dc4f3d7035592e8e9663acd806d
description: After a Batch Management job’s run completes or fails, you can delete the batch job parts or the batch job parts' failed records that are created by the run. This way, you delete only the records created by the run and not the run itself.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Delete Batch Job Parts and Failed Records

After a Batch Management job’s run completes or fails, you can delete the batch job parts or the batch job parts' failed records that are created by the run. This way, you delete only the records created by the run and not the run itself.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Batch Management. Then learn about how your product handles permissions and how to assign them.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d830e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d830e58 ">To delete a batch job run:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d830e58 ">System Administrator</td>

          </tr>
        </tbody>
      </table>

You can delete only the batch job parts and batch job parts' failed records that are associated with the Flow and the Loyalty Program Process type records.

1. From Setup, in the Quick Find box, enter Monitor Workflow Services, and then select **Monitor Workflow Services**.
2. Click a batch job run.
3. Click **Tasks** or **Failed Records**.
4. Click ![dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/batch_dropdown.png) for the batch job part or batch job part's failed record that you want to delete.
5. Click **Delete** | **Delete**.