---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b70dcfb0a8679915e46399fe127b385cd0690d7b438cf5cba8567ee236d0a896
title: Check Account Utilization By Running a Batch Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_check_account_utilization_running_batch_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_check_account_utilization_running_batch_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b337ac65a9937bd1121ca22cd724b1002555013cd0197a729ea461c9609dcb7
description: To calculate the utilization count of a large number of accounts in one go, run the Recalculate Account Utilization Count batch job.
products:
  - Life Sciences
release: "264"
---
# Check Account Utilization By Running a Batch Job

To calculate the utilization count of a large number of accounts in one go, run the Recalculate Account Utilization Count batch job.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

The Recalculate Account Utilization Count batch job recalculates account utilization from scratch and is particularly useful for the following scenarios.

- While processing bulk data imports
- During initial setup of Event Management, when trigger handlers aren't activated
- After you make configuration changes such as modifying limit records or criteria JSON.

The batch job can be invoked through the Admin Console UI settings, API, Apex code, or through custom flows, depending on your org's needs.

**Batch Job Through a Flow and Invocable Action**

To run the batch job for a specific time period, use a Salesforce flow to invoke the batch job. The Activity Plan ID input parameter is optional and controls the scope of recalculation. If you don't specify an Activity Plan ID, the batch job automatically selects activity plans based on the current time and date and recalculates utilization counts for all accounts associated with those plans. If you explicitly specify an Activity Plan ID, the batch job recalculates goal measures only for accounts related to that specific plan, even if the plan is inactive.

## Run the Recalculate Count Batch Job Via the Admin Console

When you run the job from the Admin Console, the batch job checks for activity plans associated with the current time, and recalculates the utilization count for all the accounts the activity plan is assigned to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d245034e121">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d245034e121 ">To run a batch job via the admin console:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d245034e121 ">Life Sciences Commercial Admin permission set</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select the Event Management tile.
3. In the left navigation menu, select **Field Event Jobs**.
4. In the Platform Workflow section, for Recalculate Account Utilization Count, select **Run Now**.

## Create a Flow to Run the Recalculate Count Batch Job

Configure a flow to run the Recalculate Account Utilization Count batch job. This step is optional.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d245034e215">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d245034e215 ">To run a batch job via the admin console:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d245034e215 ">Life Sciences Commercial Admin permission set</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Flows, and then select Flows.
2. Click **New Flow**.
3. Select a flow type, such as, Autolaunched Flow.
4. In the flow builder, click ![Add to flow button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png), and then select **Action**.
5. In the properties pane's searchbox, enter AccountUtil, and then select **lsc4ce\_flow\_\_RcalcAccountUtilCount**
6. Enter a label.
    
    The API Name is automatically populated.
7. Click **Save**.
8. Enter a flow label.
    
    For example, enter Run Batch Job to Recalculate Utilization.
    
    The API Name is automatically populated.
9. Save and activate your changes.