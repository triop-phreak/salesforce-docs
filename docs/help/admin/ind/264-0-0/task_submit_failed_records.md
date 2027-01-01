---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0a6192959633a4aa47ab06f228f27440f6ed180712dd164cd395229fa33ddb3
title: Submit Failed Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_submit_failed_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_submit_failed_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9e7e1802b947a541a61429df550eecbca1bb6040572e978055c105bc07937ff
description: You can submit records that a Batch Management job run failed to process for processing again. You can resubmit all the records that failed or specific failed records.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Submit Failed Records

You can submit records that a Batch Management job run failed to process for processing again. You can resubmit all the records that failed or specific failed records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Batch Management. Then learn about how your product handles permissions and how to assign them.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2461e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2461e58 ">To submit failed records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2461e58 "><span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5">View permissions information.</a>
              </span></td>

          </tr>
        </tbody>
      </table>

If you choose to submit specific failed records for processing, you can select up to 200 failed records. After you resubmit the failed records, their status changes from Failed to Resubmitted. To process the failed records, a new batch job is created and run automatically.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/images/icon_note.png)

Note If you submit failed records for processing and they fail again, you can’t use the initial batch job to resubmit the failed records again. Submit the records that failed again using the new batch job that was created initially to submit these records.

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/setup_icon.png), and select **Setup**.
2. In the Quick Find box, search for and select **Monitor Workflow Services**.
3. Open the batch job run that contains failed records.
4. Submit all the failed records for processing, or select the failed records that you want to submit.
    1. To submit all the failed records, click **Submit Failed Records**.
    2. To submit specific failed records, select the failed records on the Failed Records tab, and click **Submit Failed Records**.
5. To view the new batch job run that’s processing the failed records, click the resubmitted batch job ID on the Failed Records tab.

- **[Submit Failed Records in Flows](https://help.salesforce.com/s/articleView?id=ind.task_resubmit_failed_records_flow.htm&release=264.0.0&type=5)**  
    Use a Flow action to submit failed records for processing. You can schedule the flow to submit the failed records automatically after a batch job run is complete with the Completed with Failures status.