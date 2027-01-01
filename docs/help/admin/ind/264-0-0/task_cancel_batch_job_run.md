---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43bf949f9042fee7e7b05ae2ca013d8c922760a138e99e0fce2aeb63b61bb2ab
title: Cancel a Batch Job Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_cancel_batch_job_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_cancel_batch_job_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 788c888df47b493a523d1bc32eb33124d5b1dcf6f24bc13f1391d8aee951e772
description: Cancel Batch Management jobs runs that are in progress, including ones running for a long time and using up your Salesforce org’s resources, and ones started by mistake.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Cancel a Batch Job Run

Cancel Batch Management jobs runs that are in progress, including ones running for a long time and using up your Salesforce org’s resources, and ones started by mistake.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Batch Management. Then learn about how your product handles permissions and how to assign them.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2591e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2591e58 ">To cancel a batch job run:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2591e58 "><span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5">View permissions information.</a>
              </span></td>

          </tr>
        </tbody>
      </table>

Considerations

Keep these considerations in mind while canceling a batch run.

- When you cancel a batch job run, only the batch job parts that haven’t started processing records yet are canceled. Changes already processed by completed batch job parts aren’t reverted.
- After you cancel a batch job, you can view the completed batch job parts. You can’t view the canceled batch job parts.
- When you cancel a run, the run shows the Canceling status while some of the batch job parts are in progress. After all in-progress batch job parts complete, the run is marked as Canceled and any batch job parts that haven’t started get canceled.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/images/icon_note.png)
    
    Note The Canceling status is shown only for certain process types depending on your licenses.
- You can’t cancel a run after it’s complete.

Steps to cancel a batch run:

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/setup_icon.png), and select **Setup**.
2. In the Quick Find box, search for and select **Monitor Workflow Services**.
3. Open the batch job run that you want to cancel.
    
    Make sure that you open a batch job run that’s of the type Batch.
4. Click **Cancel Run**.
5. On the confirmation window, click **Cancel Run**.
    
    You can view the completed batch job parts in the Tasks tab.

#### See Also

- [Batch Job Cancel Business API](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_batch_job_cancel.htm)