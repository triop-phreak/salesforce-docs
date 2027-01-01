---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0be0c9e99867e872b3e319570dcd89602b894e7d6fc49c1d06c969dd07400010
title: Set Up Action Plan Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_setup_action_plan_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_setup_action_plan_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dbee15b3bb537758fca44c1109a217bbbf28eac91be270a2165decd92127f38
description: To share previous store check data with field reps based on their territory, create a store check batch job. This batch job shares action plans and associated assessment tasks based on visits shared with field reps.
products:
  - Life Sciences
release: "264"
---
# Set Up Action Plan Sharing

To share previous store check data with field reps based on their territory, create a store check batch job. This batch job shares action plans and associated assessment tasks based on visits shared with field reps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101572e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101572e66 ">To set up action plan sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101572e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

For information about visit sharing, see [Enable Visit Sharing](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_enable_visit_sharing.htm&release=264.0.0&type=5 "Turn on visit sharing so that field reps can view previous interactions other reps have had with accounts in their territories.").

1. From Setup, use the Quick Find box to find and select **Batch Management**.
2. Click **New**.
3. Enter a name.
4. For Process Type, select **Industries LSCommercial**.
5. For Execution Process, select **LSCActionPlanSharing**.
6. Select a group, and enter the batch size.
7. Enter a value for the number and interval for retries.
8. Click **Next**.
9. For Object, select **Action Plan**.
10. For Conditions, select these values.
    1. For Select Records When, select **All Conditions Met (AND)**.
    2. For Resource, select **Action Plan Type**.
    3. For Operator, select **Equals**.
    4. For Type, select **Value**.
    5. For Value, select **LS Store Check**.
11. Save the batch job.
12. Create a scheduled-trigger flow or an autolaunched flow with an action element, and add the batch job to the element. See [Create or Modify a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5&language=en_US).
    
    Based on the scheduled flow cadence, Salesforce runs the flow once or periodically.

After the flow runs, monitor the batch job. See [Monitor Your Batch Jobs](https://help.salesforce.com/s/articleView?id=sf.task_monitor_batches.htm&type=5&language=en_US).