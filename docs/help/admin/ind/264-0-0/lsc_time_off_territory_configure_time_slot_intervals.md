---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13fc61d67b842549c24b52adc266c5af40f47b1fcb5dab55734277e4fde678e7
title: Configure Time Input Modes and Time Slots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_time_off_territory_configure_time_slot_intervals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_time_off_territory_configure_time_slot_intervals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36e419c330d392e43d3fbad8f536fff4fcbc8748c0da377b5ee43ce530fe3a00
description: Define how your users log time for Time Off Territory events. You can standardize intervals such as Morning or Full Day to simplify multi-day entries. Based on your configuration, users log their time off using predefined slots, specific date and time ranges, or a hybrid mode.
products:
  - Life Sciences
release: "264"
---
# Configure Time Input Modes and Time Slots

Define how your users log time for Time Off Territory events. You can standardize intervals such as Morning or Full Day to simplify multi-day entries. Based on your configuration, users log their time off using predefined slots, specific date and time ranges, or a hybrid mode.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83366e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83366e68 ">To manage time off territory settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83366e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If you configure a slot type other than All Day, then set the slot timings within your organization's business hours. You can’t create time off territory records with start and end times outside of your organization's business hours.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Time Off Territory** and then select **Time Slot Intervals**.
3. Select the profile for which you want to apply the Time Slot Interval settings. To apply the settings to all the profiles in the org, select **Default**.
4. Select the time input mode through which users can log downtime.
    
    - Standard: Users log time using slots and manual time entry. Selecting a slot still requires time inputs.
    - Slot-based: Users choose from predefined slots.
    - Manual: Users enter the start time and end time using a time picker.
    - Hybrid: Users log time using either slots or manual entry, based on the selected slot type. Selecting a slot removes the need for time inputs, while selecting None requires time inputs.
    
    Switching between time input modes doesn’t require changes to the page layout. However, ensure that the Slot Type field remains on the layout. In Manual mode, the Slot Type field is automatically hidden.
5. For the All Day, Morning, Afternoon, and Evening time slots, select the time intervals during which you want to allow users to create time-off entries.
    
    Only slots with a defined duration can be selected in the Slot Type field when creating a time off territory record.
6. To allow users to create time-off across multiple days in Standard, Slot Based, and Hybrid modes , select **Let users create time-off slots across multiple days**.
    
    For time off spanning multiple days, separate Time Off Territory records are created for each day. Only records that meet the overlap validation requirements are created.
7. Save your changes.