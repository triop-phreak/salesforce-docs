---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a48cc264f80d77e79fb7524874516fa716d1f40cf7f59fb61227bd54ece5c46
title: Enable ‌Capacity-Based Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_enable_capacity_based_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_enable_capacity_based_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b224a8a800b96b6d952b3e2c7051ce9f2501ca3aec3cb340df18332d46d37cb
description: To view and control the number of service appointments at a shift and work-type level, enable capacity-based scheduling.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Enable ‌Capacity-Based Scheduling

To view and control the number of service appointments at a shift and work-type level, enable capacity-based scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41639e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41639e66 ">To enable capacity-based scheduling:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41639e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before enabling capacity-based scheduling, complete the [prerequisites](https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_capacity_based_scheduling.htm&release=264.0.0&type=5 "Before you use capacity-based scheduling, perform these prerequisites.").

1. From Setup, in the Quick Find box, enter Salesforce Scheduler Settings, and then select **Salesforce Scheduler Settings**.
2. Enable Capacity-Based Scheduling.
    
    By default, after you enable capacity-based scheduling, the capacity of your shift work topics is set to 0. To ensure business continuity, populate capacity values in your shift work topics so that your schedule works as it did before in one of these ways.
    
    - Initialize the capacity for existing shift records using a script. For more information on using the script, see [Initialize Shift Work Topics with Capacity](https://help.salesforce.com/s/articleView?id=platform.ls_initialize_shift_work_topics_with_capacity.htm&release=264.0.0&type=5 "Initialize capacity for shift work topics in your org.").
    - Set the capacity for shift work topics. For more information, see [Set the Capacity Limit for a Service Territory](https://help.salesforce.com/s/articleView?id=platform.ls_set_the_capacity_limit_for_a_service_territory.htm&release=264.0.0&type=5 "Specify the number of appointments that can be scheduled for a shift work type.") and [Set Capacity for Shifts](https://help.salesforce.com/s/articleView?id=platform.ls_set_capacity_for_shifts.htm&release=264.0.0&type=5 "For each shift, set the number of appointments that can be booked for a particular work type.")

- **[Initialize Shift Work Topics with Capacity](https://help.salesforce.com/s/articleView?id=platform.ls_initialize_shift_work_topics_with_capacity.htm&release=264.0.0&type=5)**  
    Initialize capacity for shift work topics in your org.