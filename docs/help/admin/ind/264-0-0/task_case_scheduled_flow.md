---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0de08897796532eaecbc5448757db5a562b8280579026581f2ce353c3e009586
title: Schedule the Batch Job to Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_case_scheduled_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_case_scheduled_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1d64da08eba0edfa3415efe5ad6a0ac0774eb007380b60eff684d899ce4929a
description: Now that the Process Closed Cases batch job is created, a scheduled flow must be created to run this batch job. The batch job processes the Deleted Closed Cases flow.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Schedule the Batch Job to Run

Now that the Process Closed Cases batch job is created, a scheduled flow must be created to run this batch job. The batch job processes the Deleted Closed Cases flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Batch Management. Then learn about how your product handles permissions and how to assign them.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1575e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1575e58 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1575e58 ">Manage Flows system permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1575e58 ">To run a batch job:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1575e58 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/setup_icon.png), and select **Setup**.
2. In the Quick Find box, search and select **Flow**.
3. Click **New Flow**.
4. Select **Scheduled Automations** | **Schedule-Triggered Flow**.
5. Add the **Action** element onto the canvas.
6. Select the **Process Closed Cases** batch job.
7. Name the action as **Delete Closed Cases**.
8. Click **Set Schedule**.
9. Select the following, and click **Done**.
    
    - Start Date: January 1, 2027
    - Start Time: 12:00 am
    - Frequency: Weekly
10. Name the flow as Run Batch to Delete Closed Cases, and click **Save**.
11. Activate the flow.

Use Monitor Workflow Services page to track your batch job runs.

#### See Also

- [Run a Batch Job](https://help.salesforce.com/s/articleView?id=ind.task_schedule_batch_flow.htm&release=264.0.0&type=5 "A flow is used to run batch jobs. After a batch job is activated, it appears as an action in the Flow Builder. Use the Batch Job action to schedule your batch job's runs.")
- [Monitor Your Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.task_monitor_batches.htm&release=264.0.0&type=5 "Monitor the status and health of your batch jobs using Monitor Workflow Services. You can monitor each instance of a batch job run and drill down to view details about each batch job part.")