---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88579f348dd0a7c5f5c83435d818fc240d0756b92301385508c25ce1737a2cad
title: Use Time Sheets in the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_time_sheets.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_time_sheets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa698b9f3c9700398f2ebaf3719122fed03a63a61c4d7f991ac342cecabe130c
description: View time sheets, log working hours, and submit time sheets for approval on the go.
products:
  - Field Service
release: "264"
---
# Use Time Sheets in the Field Service Mobile App

View time sheets, log working hours, and submit time sheets for approval on the go.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159080e72">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159080e72 ">To view time sheets and time sheet entries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159080e72 ">Read on time sheets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159080e72 ">To create, update, or delete time sheet entries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159080e72 ">Edit on time sheets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159080e72 ">To create time sheets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159080e72 ">Create on time sheets</td>

          </tr>
        </tbody>
      </table>

To ensure that mobile workers can access time sheets on their mobile devices, make sure that you follow the setup steps in [Set Up Time Sheets](https://help.salesforce.com/s/articleView?id=service.fs_set_up_timesheets.htm&release=264.0.0&type=5 "Before your mobile workers can start logging their hours using time sheets, lay down the foundation. Enable time sheets on the Field Service mobile app, set up an approval process, and customize time sheet fields.").

1. To access mobile time sheets, tap **Profile**, then tap ![the time sheets clock icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_time_sheet_icon.png).
2. View your current time sheets or use the dropdown menu to view past time sheets. To view time sheet details, such as time sheet entries and related lists, tap **View Time Sheet**.
    
    The Current Time Sheets list view shows time sheets that are within the current time period. Once the time period is over, time sheets are moved to the Past Time Sheets list view. For example, if your time period ends on Friday, a new time sheet appears in the Current Time Sheets list view on Monday.
3. To create time sheet entries, navigate to the time sheet overview screen. Then tap **+** next to a date in the time sheet, and enter the time sheet entry details.
4. To submit a time sheet, navigate to a current or past time sheet and tap **Submit**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note If the Salesforce admin hasn't set up an approval process, users don't see the Submit button.

Considerations and limitations for mobile time sheets:

- Time sheets list views are custom list views. To use time sheet list views, the user must have the Access Lightning Web Components in Field Service Mobile permission enabled.
- Only the time sheet owner has access to view, track, modify, or submit a time sheet. To provide that access to a different user, reassign ownership to the new user.
- Salesforce syncs time sheet data to the cache. If mobile users are offline, they can see time sheets that were previously viewed and cached. When they go back online and their device's time sheet data is out of sync with the server's data, they are prompted to review a new version of their time sheet. Users must be online to submit time sheets.
- To access mobile time sheets for the first time, users may need to log out and then log back in to the Field Service mobile app.
- The service resource must own the time sheet record for the time sheet icon to show on the Profile tab.
- After a user submits a time sheet, the status doesn’t visually update from Unsubmitted to Pending. To view the updated status, refresh the screen.
- In the mobile app, the submitter can’t choose an approver manually.
- To give the best performance and offline experience, users can't update time sheets that are pending or approved. If your workflow allows these changes, you can use a quick action or flow to update the status.

#### See Also

- [Create Time Sheet Templates](https://help.salesforce.com/s/articleView?id=service.fs_create_timesheets.htm&release=264.0.0&type=5 "You can automatically create time sheets from a template so that service resources can track their time and work. Specify the time period each time sheet covers, such as a week or month, and track specific tasks, travel time, and break time. Time sheets are created one day before their start date. You can only create time sheets for service resources of the type Technician.")
- [Set Up Time Sheets](https://help.salesforce.com/s/articleView?id=service.fs_set_up_timesheets.htm&release=264.0.0&type=5 "Before your mobile workers can start logging their hours using time sheets, lay down the foundation. Enable time sheets on the Field Service mobile app, set up an approval process, and customize time sheet fields.")
- [Time Sheet Fields](https://help.salesforce.com/s/articleView?id=service.fs_timesheets_fields.htm&release=264.0.0&type=5 "Time sheets and time sheet entries have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")