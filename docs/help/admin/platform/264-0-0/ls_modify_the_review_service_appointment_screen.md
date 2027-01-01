---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3973d92fc808aea00f583336356f98b459b05b8e20c7f06f3d1a42f3ca83be94
title: Modify the Review Service Appointment Screen
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_modify_the_review_service_appointment_screen.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_modify_the_review_service_appointment_screen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04e42ab63b0dcc81dc2175b7221f983d99b4ea73e60ca908a7032ae302ec8643
description: To modify the Review Service Appointment Screen layout for users, change the Service Appointment layout assigned to the users' profile.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Modify the Review Service Appointment Screen

To modify the Review Service Appointment Screen layout for users, change the Service Appointment layout assigned to the users' profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31112e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31112e66 ">To modify page layouts for Service Appointment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31112e66 ">
              <ul>
                <li>View Setup and Configuration</li>

                <li>Customize Application</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Here are some considerations for adding and removing fields from the page layout:

- You can remove the Service Resource section by setting the Show Service Resource attribute's value to {!$GlobalConstant.False}. For more information, see [Flow Screen Component: Review Service Appointment](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_review_srvc_appt.htm&release=264.0.0&type=5 "Enables guest users to view a service appointment.") and [Flow Screen Component: Review Inbound or Outbound Service Appointment](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_review_in_out_srvc_appt.htm&release=264.0.0&type=5 "Enables licensed users and community users to view and modify a service appointment.").
- You can’t delete Parent Record, Earliest Start Permitted, Due Date, Address, and Status field. However, the Review Service Appointment screen only shows the Parent Record and Address fields.
- The Review Service Appointment screen shows the Work Type field even if the field isn't added to the page layout.
- The Review Service Appointment screen shows these fields as read-only fields:
    - AppointmentType
    - SchedStartTime
    - SchedEndTime
    - Comments
    - AccountId
    - ParentRecordId
    - ServiceTerritoryId
    - Address
- Even if these fields are a part of the page layout, the Review Service Appointment screen doesn't show these fields:
    - EarliestStartTime
    - DueDate
    - WorkTypeId
    - Duration
    - DurationType
    - DurationInMinutes
    - CancellationReason
    - ContactId
    - Status
    - OwnerId
    - ArrivalWindowStartTime
    - ArrivalWindowEndTime
    - ActualStartTime
    - ActualEndTime
    - ActualDuration
    - ServiceNote
    - StatusCategory

1. From the object management settings for Service Appointments, go to Page Layouts.
2. Select the page layout that you want to modify.
3. Modify the page layout.
    
    For more information, see [Customize Page Layouts with Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_pd.htm&type=5&language=en_US).
4. Save your changes.