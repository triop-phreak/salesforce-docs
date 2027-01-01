---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1eb748af440e7bb6449ab6170d6fa8bb7028dca1aa439da672264aff7cc202cd
title: Configure Scheduling Policies for Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_configure_appointment_slot_intervals_with_scheduling_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_configure_appointment_slot_intervals_with_scheduling_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 723e9e94cc0b5edc9bcd83097ac691ee88599b14aa9e2699465405d5c84905e8
description: Make it easy for multi-step scheduling users to find and book appropriate slots. Configure time slot intervals to determine the intervals in which each appointment starts. Also enable Salesforce Scheduler to use service territory member’s shifts to search for slots.
products:
  - Life Sciences
release: "264"
---
# Configure Scheduling Policies for Advanced Therapy Management

Make it easy for multi-step scheduling users to find and book appropriate slots. Configure time slot intervals to determine the intervals in which each appointment starts. Also enable Salesforce Scheduler to use service territory member’s shifts to search for slots.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d231197e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231197e66 ">To edit the default scheduling policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231197e66 ">Asset Scheduler add-on license</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Scheduling, and then select **Scheduling Policies**.
2. Click **Edit** next to Default Appointment Scheduling Policy.
3. In Appointment Start Time Interval, select the appropriate time interval for appointment slots, in minutes. For example, select **60** to set one-hour time intervals between appointment start times.
4. Choose how you want to configure the availability of slots.
    1. To configure availability with only shift records, enable **Use service territory member’s shift**. Disable **Use service territory’s operating hours with shifts** and **Enforce Account's Visiting Hours**.
    2. To configure availability with shift records and the time slots for the operating hours at a service territory, enable **Use service territory member’s shift** and **Use service territory’s operating hours with shifts**. Disable **Enforce Account's Visiting Hours**.
    3. To configure availability with only time slots, disable **Use service territory member’s shift** and **Use service territory’s operating hours with shifts**. Make sure you assign time slots to work types.
5. Save your changes.

#### See Also

- [_Salesforce Help_: Scheduling Policy Rules in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_scheduling_policies.htm&type=5&language=en_US)
- [_Salesforce Help_: Determine Appointment Time Slots with Shifts](https://help.salesforce.com/s/articleView?id=platform.ls_determine_time_slot_with_shifts.htm&type=5&language=en_US)