---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a54927dab596f47ea980977ee75c45d2462bb57083356f206838facb9f1e448
title: Schedule On-Site Group Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_schedule_group_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_schedule_group_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc7e4599f4c20a7176c8800be719dea84b8efedec46641cd43b710cdfa009f57
description: Reserve an open time slot at one of your branches with one or more resources for multiple customers.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Schedule On-Site Group Appointments

Reserve an open time slot at one of your branches with one or more resources for multiple customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5188e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5188e64 ">To schedule, reschedule, or cancel on-site appointments</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5188e64 ">Workforce Scheduling On-Site Resource OR Workforce Scheduling Manager OR Workforce Scheduling CRM User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, enter Cases, and then select **Cases**.
2. Select a record.
3. Click **Schedule New Appointment**. The underlying object can be a service appointment or an interaction.
4. Select a Work type.
5. Select **On-site**.
6. Select **Group Appointment**.
7. If the scheduling object is Interaction, enter a name for the interaction.
8. Select the branch at which you want to schedule the appointment.
9. Search for a resource and select an appropriate slot and click **Next**.
10. Select the object that you want to use to add attendees. For example, **Account, Contact, or Lead**.
11. Search for and add records.
12. Set the maximum number of attendees.
13. Optionally, enable the following options
    - **Enrollment via Experience Cloud Portal**: allow your users to enroll themselves through your Experience Cloud sites.
    - **Enrollment via Invitation Link**: receive a shareable invitation link that you can send to your users to enroll. Copy the link for the appointment to add to your email invitations to your users.
14. Click **Next**.
15. Confirm the details of the group appointment and click **Next**.