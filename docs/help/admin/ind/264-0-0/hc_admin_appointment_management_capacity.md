---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdcd92d27939500a6ec42fe3acefef2a18c180a9d244d11ee642a1a1b2c45592
title: Set Up Capacity-Based Scheduling for Intelligent Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_capacity.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_capacity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 473ef1e3f83d8a4d2bc25aabb251cb07fd2b6573eaff9165489117d57505b77c
description: Limit the number of appointments a scheduler can book for a given shift and type of work. For example, set a cap on the number of new patients a scheduler can book with a provider or at a clinic per day.
products:
  - Health
release: "264"
---
# Set Up Capacity-Based Scheduling for Intelligent Appointment Management

Limit the number of appointments a scheduler can book for a given shift and type of work. For example, set a cap on the number of new patients a scheduler can book with a provider or at a clinic per day.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124032e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124032e71 ">To administer Intelligent Appointment Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124032e71 ">Health Cloud Appointment Management permission set</td>

          </tr>
        </tbody>
      </table>

This feature requires the use of Salesforce Scheduler as the back-end scheduling system.

1. If you haven't already done so, complete the Salesforce Scheduler prerequisites for capacity-based scheduling.
    1. Run a script that verifies that none of the existing Shift Work Topic records have the All Topics Supported field enabled. The script deletes such shift work topics and then creates individual shift work topics for all the work types or work type groups.
    2. Configure shifts.
    3. Complete the prerequisite tasks and then, in Setup, enable **Multiple Topics for Shifts**.
2. In Setup, enable **Capacity-Based Scheduling**. Then update the capacity of your shift work topics.
    
    By default, after you enable capacity-based scheduling, the capacity of your shift work topics is set to 0. To populate capacity values in your shift work topics, you can run a script or manually set the capacity for the shift work topics.
3. Specify the type of limit to use in service territories and the maximum capacity for shifts.
    1. In service territories, for Service Appointment Limit Type, select either **Maximum Limit** or **Achievable Limit**.
    2. In shifts, for Maximum Appointment Capacity, set the maximum number of appointments that can be scheduled.
4. Add the Service Territory Capacity Summary component to the service resource or service territory page.

#### See Also

- [Enable and Configure Capacity-Based Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_capacity_based_scheduling.htm&language=en_US)
- [Update Your Shift Work Topics for Capacity-Based Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_update_shift_work_topics_for_capacity_based_scheduling.htm&language=en_US)