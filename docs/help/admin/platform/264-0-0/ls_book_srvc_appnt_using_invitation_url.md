---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2aaf9930396562d4e9a32b42aca80a09d6d34ce9547a9696ede28abbe47c60d
title: Book a Service Appointment by Using an Appointment Invitation URL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_book_srvc_appnt_using_invitation_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_book_srvc_appnt_using_invitation_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79489409883d50e71cfd5254d476391d29b6ba90da168c391eae26426f35c6d8
description: Use the appointment invitation URL to book service appointments.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Book a Service Appointment by Using an Appointment Invitation URL

Use the appointment invitation URL to book service appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45199e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45199e66 ">To book an appointment by using an invitation URL or to modify an appointment booked
              by using an invitation URL:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45199e66 ">
              <p style="margin-bottom:0;">Read Access on Appointment Invitation object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45199e66 ">To book an appointment by using an invitation URL for a Guest profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45199e66 ">Read Access on Appointment Invitation object.</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png)

Important

- To book appointments by using invitation URLs, users must have access to appointment invitations, service territories, work types or work type groups, and service resources that are selected in the invitation URLs. Users must also have access to the Book Appointment from Invitation flow. Administrators can provide the required read-only access to the objects by using sharing settings or Apex sharing.
- To either book appointments by using invitation URLs or modify appointments that are booked by using invitation URLs, ensure that profiles have visible field-level security access to the Appointment Invitation field of the Service Appointment object.

1. Use a web browser to go to the appointment invitation URL.
    
    The URL opens with the starting week of when the service resource is available. The calendar shows only the time slots that are available between the shared start and end dates. You can use ​​![previous week icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_previous_icon.png) and ![next week icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_next_icon.png) to go to previous week and next week, respectively. Use ![first week icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_first_week_icon.png) and ![last week icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_last_week_icon.png) to jump to the first week and last week of availability, respectively.
2. Select a time slot, and then click **Next**.
3. Review your service appointment details. Optionally, you can enter a subject and description for the appointment.
4. If you’re a guest user, enter your first name, last name, email address, and phone number.
5. Click **Next**, and then click **Finish**.
    
    If you’re prompted for a verification code after you click **Next**, enter the 6-digit code that’s sent to your email address, and then click **Next**. If you don’t receive the code, click **Resend code**.

#### See Also

- [Grant Guest Users Required User and Object Permissions](https://help.salesforce.com/s/articleView?id=platform.ls_guest_user_permissions.htm&release=264.0.0&type=5 "To schedule appointments, guest users need certain user and object permissions. You can grant these permissions to guest users through the guest user profile for your Experience Cloud site.")
- [Grant Authenticated Users Required User and Object Permissions](https://help.salesforce.com/s/articleView?id=platform.ls_comm_user_permissions.htm&release=264.0.0&type=5 "To schedule appointments, authenticated users need certain user and object permissions. You can grant these permissions to users through their user profiles or permission sets.")