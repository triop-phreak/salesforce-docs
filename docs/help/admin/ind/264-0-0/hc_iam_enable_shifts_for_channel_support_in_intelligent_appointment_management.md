---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 002c2ec39b50bd7ac69668a47d94c027c56ba6be710e1cc0b08bf10037fc5268
title: Create and Enable Shifts for Channel Support in Intelligent Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_iam_enable_shifts_for_channel_support_in_intelligent_appointment_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_iam_enable_shifts_for_channel_support_in_intelligent_appointment_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1e61e45a5bf6355ae2abf654b9d01c51ef25fec351c1b3a370206bd803138ed
description: Create shifts to specify the availability of providers and assets for appointments. Then, set up engagement channel types to give patients and providers the flexibility to meet over the phone, with video, or in person. Don't use appointment modes with shifts.
products:
  - Health
release: "264"
---
# Create and Enable Shifts for Channel Support in Intelligent Appointment Management

Create shifts to specify the availability of providers and assets for appointments. Then, set up engagement channel types to give patients and providers the flexibility to meet over the phone, with video, or in person. Don't use appointment modes with shifts.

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
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d207362e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d207362e66 ">To view, create, and update shifts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d207362e66 ">View, create, and edit on Shifts, Service Territories, Service Resources, and Service
              Territory Memberships</td>

          </tr>
        </tbody>
      </table>

1. Create shifts that vary daily or weekly, and then select or configure a scheduling policy with the appropriate criteria for appointment scheduling.
    
    Assign both a service resource and a service territory to the shifts. Always select a service territory when you’re creating a recurring shift.
2. Enable the Schedule Appointments Using Engagement Channels setting.
    1. From Setup, in the Quick Find box, enter Salesforce Scheduler Settings, and then select **Salesforce Scheduler Settings**.
    2. Turn on Schedule Appointments Using Engagement Channels
3. Create engagement channel types. Engagement channel types are means of communication such as Phone, Video, and In Person.
    1. From the App Launcher, find and select **Engagement Channel Types**.
    2. Click **New**.
    3. Enter a name for the engagement channel. For example, Phone.
    4. Select a contact point type from the dropdown.
    5. Under the Usage Type list, move Salesforce Scheduler to the Chosen list.
    6. Select **Active**.
    7. Save your changes.
4. Create an engagement channel work type that links an engagement channel to a work type.
    1. From the Engagement Channel Types list view, open an existing engagement channel type.
    2. From the Setup menu, click **Edit Object**.
    3. Click **Page Layouts**, and then select **Engagement Channel Type Layout**.
    4. Click **Related Lists**, and drag the Engagement Channel Work Type related list to the Related Lists section of the page.
    5. Save your changes.
    6. Refresh the engagement channel type record, and then click the Related tab.
    7. From the Engagement Channel Work Type related list, click **New**.
    8. Specify a work type.
    9. Save your changes.
5. Add channels to a shift.
    1. From the App Launcher, find and select **Shifts**.
    2. From the Shifts list view, open an existing shift.
    3. From the Setup menu, click **Edit Object**.
    4. Click **Page Layouts**, and then select **Shift Layout**.
    5. Click **Related Lists**, and drag the Shift Engagement Channels related list to the Related Lists section of the page.
    6. Save your changes.
    7. Refresh the shift record, and then click the Related tab.
    8. From the Engagement Channel Work Type related list, click **New**.
    9. Search for and select a specific channel or select **All Engagement Channels Supported**.
    10. Save your changes.

When you configure the Intelligent Appointment Management console, the call center agent or care provider coordinator can now filter the provider’s or asset’s available appointment slots based on the channel type. For instance, they could filter to only see available video slots.

#### See Also

- [_Salesforce Help_: Engagement Channels](https://help.salesforce.com/s/articleView?id=platform.ls_engagement_channels.htm&type=5&language=en_US)
- [_Salesforce Help_: Manage Shifts in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_manage_shifts.htm&type=5&language=en_US)
- [_Salesforce Help_: Determine Appointment Time Slots with Shifts](https://help.salesforce.com/s/articleView?id=platform.ls_determine_time_slot_with_shifts.htm&language=en_US)