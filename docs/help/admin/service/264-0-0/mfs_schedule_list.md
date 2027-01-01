---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b78f36ded953f8a2a05e44af0093655774040266dd67f0009f72cae61a41f952
title: Set Up the Schedule Tab in the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_schedule_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_schedule_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abef851f23c07697defdb46f195bb6f3dc5c56a70f64190068f0054ccc2f0809
description: The Schedule tab in the Field Service mobile app shows service appointments that are assigned to the user. The Schedule tab layout is based on a list view specified in Setup. If no list view is specified, it uses the service appointment search layout.
products:
  - Field Service
release: "264"
---
# Set Up the Schedule Tab in the Field Service Mobile App

The Schedule tab in the Field Service mobile app shows service appointments that are assigned to the user. The Schedule tab layout is based on a list view specified in Setup. If no list view is specified, it uses the service appointment search layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36176e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36176e78 ">To modify search layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36176e78 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36176e78 ">To create custom list views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36176e78 ">
              <p>Read on the type of record included in the list</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Customize List Views</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36176e78 ">To create, edit, or delete public list views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36176e78 ">Manage Public List Views</td>

          </tr>
        </tbody>
      </table>

![The schedule screen with map on the iOS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/iOS_Map_Schedule.png) ![The schedule screen with map on Android](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/Android_Map_Schedule.png)

You can base the Schedule tab on a list view. Using a list view allows you to set criteria to filter the records that appear to app users.

1. Create a service appointment list view with up to four fields. Set filter criteria to filter the records according to your use case. Note the API name of the list view.
2. From Setup, in the Quick Find box, enter Field Service Mobile, and then select **Field Service Mobile Settings**.
3. Click the arrow next to the mobile settings you want to define the list view for and select **Show Details**.
4. Under Customization, edit the Default List View Developer Name and enter the API name of the list view you want to use.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note The Default List View Developer Name is the name of the list view that shows when the mobile Service Appointment page is first opened. If the Default List View Developer Name isn’t defined, mobile users see their service appointments within the date picker range. This list and the list defined are available offline. However, there isn’t an option to change to another list view on the mobile device unless the Default List View Developer Name is defined.
5. Save your changes.

If no list view is specified in Setup, users viewing service appointments from the Schedule tab see the following fields:

- Scheduled Start
- Scheduled End
- Address
- The top two fields in the Service Appointment search layout.

Considerations for Customizing the Schedule Tab

- The service appointment calendar view appears differently on Android and iOS devices. On Android, the calendar uses a month view. On iOS, the calendar uses a week view.
- If the Schedule tab is based on a list view, including the Scheduled Start field in your list view filter lets app users see a date picker with a range of 45 days before and after the current date. If the list view doesn’t include this field, users see a single Schedule tab of the user’s appointments based on your filter criteria, as it would appear on the desktop site.
- While list views can be set for a range of ±45 days, this may affect performance. We recommend configuring list views for a range of ±15 days to maintain optimal performance.
- Each list view displays a maximum of 1000 service appointments for a 90-day window. For example, if your 90-day window contains 1100 service appointments, only 1000 of those appointments are displayed.
- The app prominently displays the top two fields of the service appointment search layout, so consider which fields your mobile workers want to see on the Schedule tab. Many users, for example, prefer to see Subject instead of the service appointment ID. Scheduled Start and Address are displayed in the same location regardless of the list view or search layout settings
- Service appointments in the schedule list are shown in chronological order. This order can’t be changed.
- Custom lookup fields aren’t supported and don’t appear on the Schedule tab.
- Formulas aren't supported on the Schedule tab.
- Multi-day appointments appear on the Schedule tab in the following way:
    - If a multi-day appointment includes both a Scheduled Start and Scheduled End, the appointment appears on the schedule for every day between those two dates and includes a visual progress bar representing the job’s scheduled completion.
    - If a multi-day appointment includes a Scheduled Start but not a Scheduled End, the appointment appears on the schedule every day after the Scheduled Start date until the appointment is complete.
    - If a multi-day appointment doesn’t include a Scheduled Start, the appointment doesn’t appear in the Field Service mobile app.
- To add resource absences to the list of Schedule tab items, turn on Display resource absences in the Schedule page on any Field Service mobile settings configuration. Mobile workers get an integrated view of their schedule on calendar-based list views.
- The Recently Viewed list view isn’t supported. When accessed, it doesn’t return records, and an error is returned.

#### See Also

- [Customize the Work Order Overview Screen in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_work_order_overview.htm&release=264.0.0&type=5 "When a user taps a service appointment on the Schedule tab, an overview of the work order is shown. You can customize the highlights and cards shown on the work order overview screen.")
- [Field Service Mobile App Limitations](https://help.salesforce.com/s/articleView?id=service.mfs_limits.htm&release=264.0.0&type=5 "Review limitations and considerations for the Field Service mobile app for Android and iOS.")