---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11fbbdbce18fa8cb7ae8751d8052cd5a749013c5a6c857ba1dc2ddb5a5c6e126
title: Set Up Best Time for Account Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_address_set_up_best_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_set_up_best_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 977b9e5c56f0fb2286ca89d7f401a81467ecd703f1b84f87e8746c93687e217a
description: Customize the Best Time feature to help sales reps identify the optimal times for contacting healthcare providers (HCPs) at their addresses.
products:
  - Life Sciences
release: "264"
---
# Set Up Best Time for Account Address

Customize the Best Time feature to help sales reps identify the optimal times for contacting healthcare providers (HCPs) at their addresses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d155010e72">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155010e72 ">To set up best time</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155010e72 ">Life Sciences Commercial Admin permission set</td>

            </tr>
          </tbody>
        </table>

## Configure Best Time Parameters

Set up Best Time parameters and manage how sales reps can view and edit their personal best times, the provider's best times, unavailable times, appointments, and set appointment duration.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Address Administration**, and then select **Best Time Setup**.
3. For Apply Settings To, select whether you want to apply the settings to all the profiles in your org or to a specific profile.
    1. To apply the settings to all the profiles in your org, select **SOrg Default**.
    2. To apply the settings to a specific profile in your org, select **Profile**.
4. Under Availability Settings, configure these settings as needed.
    - Let users edit the unavailable time.
    - Let users edit the healthcare provider’s best time.
    - Let users edit appointments.
    - Let users edit their best time.
    - Select an appointment duration.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Appointment Duration sets the slot size only in the Best Times edit grid, on the desktop site and in the Life Sciences Cloud mobile app. The read-only grid always shows one-hour columns with a dashed line at the half hour, whatever duration you select.
5. Under General Settings, select whether you want to allow users to filter accounts by best time or not.
6. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note If you apply availability settings at a profile level, repeat steps 4 and 5 for all the relevant profiles.

## Enable Planner Settings

Configure Planner settings for the Best Times tab's calendar view.

1. From the App Launcher, find and select **Admin Console**.
2. Select the Planner Administration tile.
3. For First Day of Work Week, select a day.
4. For Work Day Start Time, select a start time for the workday.
5. For Hourly Slots Viewable on Calendar, select the number of slots you want to display on the calendar.
6. For Time Format, enter a time format for the calendar.
7. Save your changes.