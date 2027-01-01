---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a736cf74786c1fd52829fa0cb0d42b24ce4cec5680502db0b105a3ee4e008f0
title: Create Operating Hours in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_create_oh_and_ts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_create_oh_and_ts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0398e46906db679b54288afcbf1361f6f282b29c62e0b1efd52b8d5b64fab1e1
description: View, create, and modify operating hours and time slots on the Operating Hours tab in the Salesforce Scheduler Setup app. Or use the Operating Hours component on a work type, service territory, or service territory member record page.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create Operating Hours in Salesforce Scheduler

View, create, and modify operating hours and time slots on the Operating Hours tab in the Salesforce Scheduler Setup app. Or use the Operating Hours component on a work type, service territory, or service territory member record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51327e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">To view the Operating Hours tab and operating hours:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">Read on operating hours</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">To create operating hours:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">Create on operating hours, Read on Appointment Topic Time Slot</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">To update operating hours:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">Edit on operating hours, Read on Appointment Topic Time Slot</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">To delete operating hours:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">Delete on operating hours</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">To view time slots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">Read on operating hours</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">To update, create, or delete time slots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">Edit on operating hours</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">To assign operating hours to service resources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">Edit on service resources</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">To assign operating hours to service territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">Edit on service territories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">To assign operating hours to accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51327e69 ">Edit on accounts</td>

          </tr>
        </tbody>
      </table>

1. In the Salesforce Scheduler Setup app, on the Operating Hours tab, click **New**.
    
    Alternatively, you can click **Add Time Slots** on the Operating Hours component on a service territory, work type, or service territory member record page. If you don’t see the Operating Hours component on these record pages, see [Add the Operating Hours Component to a Lightning Page](https://help.salesforce.com/s/articleView?id=platform.ls_add_oh_page.htm&release=264.0.0&type=5 "Add the Operating Hours component to the service territory, service territory member, and work type record pages.").
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_tip.png)
    
    Tip You can navigate to a service territory member record in any of these ways:
    
    - On the service resource record page, find the Service Territories related list, then click the member number.
    - On the service territory record page, find the Service Territory Members related list, then click the member number for the territory member.
2. Enter a name for the operating hours and select a time zone.
3. To add a time slot, under Set Service Appointment Windows, click **Add Row**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note The total number of time slots that you can add is limited to 200.
4. Select a day, start time, and end time for the time slot.
    
    Add more rows as required.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note If the end time is on the next day, that time slot appears in the next day’s column while scheduling an appointment. For example, the start time is 8:00 PM on Tuesday and the end time is 12:00 AM on Wednesday. The time slot appears in the column for Wednesday and not in the column for Tuesday.
5. If Concurrent Scheduling is enabled, you can also define time slots for concurrent appointments and specify the maximum number of appointments that can be made in a time slot. Under Set Concurrent Service Appointment Windows, click **Add Row**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Create concurrent time slots only for those operating hours that you plan to assign to service territory members. During appointment scheduling, only the concurrent time slots in the service territory member’s operating hours are available for selection. Any concurrent time slots in the work type’s or service territory’s operating hours aren’t available.
6. Select a day, start time, end time, maximum number of appointments, and appointment topic for the time slot.
    
    Add more rows as required.
7. Save your changes.

#### See Also

- [Enable and Configure Concurrent Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_concurrent.htm&release=264.0.0&type=5 "With concurrent scheduling, it’s easy to schedule multiple customer appointments in the same time slot. For example, a doctor’s office can let several patients book a Monday 1-2 PM appointment to ensure against downtime. Appointments appear as overlapping events on the Salesforce Calendar.")