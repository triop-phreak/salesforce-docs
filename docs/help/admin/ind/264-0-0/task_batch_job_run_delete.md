---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 771ed07df39370e17cbf6bb8f4f41c45785e2c9b6c19eabc5dfeb42d050d089e
title: Delete a Batch Job Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_batch_job_run_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_batch_job_run_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce25fa530c13bec2ef7b97e3f9d0fc85cdc6c75a4d94e72a89d657c566cfef82
description: You can delete batch job runs that are either completed or have failed. When you delete a run, its associated batch job parts and batch job part failed records are also deleted.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Delete a Batch Job Run

You can delete batch job runs that are either completed or have failed. When you delete a run, its associated batch job parts and batch job part failed records are also deleted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Batch Management. Then learn about how your product handles permissions and how to assign them.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d944e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d944e58 ">To delete a batch job run:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d944e58 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Monitor Workflow Services, and then select **Monitor Workflow Services**.
2. Click ![dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/batch_dropdown.png) next to the batch job run that you want to delete.
3. Click **Delete** | **Delete**.

The batch job run and its associated batch job parts and batch job part failed records are deleted.

- **[Delete Batch Job Parts and Failed Records](https://help.salesforce.com/s/articleView?id=ind.task_batch_job_part_failed_record_delete.htm&release=264.0.0&type=5)**  
    After a Batch Management job’s run completes or fails, you can delete the batch job parts or the batch job parts' failed records that are created by the run. This way, you delete only the records created by the run and not the run itself.