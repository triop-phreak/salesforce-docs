---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60b571b63b25b4ed590eb5a6a9e6478c055a9697a59f7f4ad98a71ff2be51608
title: Submit Failed Records in Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_resubmit_failed_records_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_resubmit_failed_records_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68ecaa01f1a8f2c2b06b8a668a64fdca8b9eaddf6f3eb28c3a42adcbb13207b3
description: Use a Flow action to submit failed records for processing. You can schedule the flow to submit the failed records automatically after a batch job run is complete with the Completed with Failures status.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Submit Failed Records in Flows

Use a Flow action to submit failed records for processing. You can schedule the flow to submit the failed records automatically after a batch job run is complete with the Completed with Failures status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Batch Management. Then learn about how your product handles permissions and how to assign them.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1930e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1930e58 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1930e58 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/setup_icon.png), and select **Setup**.
2. In the Quick Find box, search and select **Flows**.
3. Click **New Flow**.
4. Configure the flow.
5. Add the **Action** element at the specific point in the flow where the batch job runs failed records must be submitted.
6. Either search for the Submit Failed Records action or find the action from the Batch Job category.
7. In the Batch Job ID field, specify the ID of the batch job run that contains the failed records you want to submit for processing.
    
    You can find the ID from the Run ID column in the list views of the Monitor Workflow Services page. You can also get the Run ID by using a flow resource.
8. To submit specific failed records, include Failed Records IDs, and specify the failed records IDs in a comma-separated list.
    
    You can find the record IDs from the Batch Job Part Failed Record ID column on the Failed Records tab of the batch job run. You can also get the Batch Job Failed Record ID by using a flow resource.
9. Configure the remaining elements in the flow.
10. Save and activate the flow.

#### See Also

- [Submit Failed Records Batch Job Invocable Action](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/actions_obj_submit_failed_records_batchjob.htm)