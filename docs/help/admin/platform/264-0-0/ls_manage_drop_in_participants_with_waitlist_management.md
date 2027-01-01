---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e34bd04ed38bf4d5f4f7078403b29941dcf58c900e7e603ff7afbb58afcbfe1
title: Manage Waitlists and Drop-In Appointments in the Lobby Management Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_manage_drop_in_participants_with_waitlist_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_manage_drop_in_participants_with_waitlist_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f5ab639b42fde06a6af44e693bf47cfc90f89beaacdf56614c66fb44614edfd
description: Using Lobby Management, greeters can view and manage waitlists.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Manage Waitlists and Drop-In Appointments in the Lobby Management Tab

Using Lobby Management, greeters can view and manage waitlists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51656e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51656e66 ">To view waitlists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51656e66 ">Read and Edit on Waitlist</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51656e66 ">To check in customers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51656e66 ">
              <ul>
                <li>Read on Account, Contact, Service Resource, Service Territory, Waitlist, and Work
                  Type.</li>

                <li>Create, Read, and Edit on Appointment Category</li>

                <li>Create on Lead</li>

                <li>Read and Write on the Waitlist record</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51656e66 ">To create appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51656e66 ">Create on Service Appointment</td>

          </tr>
        </tbody>
      </table>

The greeter persona doesn’t need a Scheduler PSL license to access the Lobby Management tab and manage drop-in customers.

- On the Lobby Management tab, greeters can check all the available service territories, view the active and inactive waitlists, and refresh the available waitlists.
    
    Each waitlist shows the total number of waitlist participants and the total appointment duration. The total appointment duration is the sum of estimated durations of work types associated with service appointments. Salesforce Scheduler updates the total appointment duration when a greeter adds a customer to the waitlist.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note If there are no waitlists created for a service territory, the lobby management tab shows only the Scheduled Service Appointments list.
- When customers check in using the QR code, their appointments are shown in the waitlist. Greeters can view and manage the appointments in the waitlist. Greeters can also check in customers directly from this view.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Customers can’t add themselves to the same meeting topic more than one time.
- To view the waitlist details, click ![Open waitlist details icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_icon_open_waitlist_details.jpg).
    
    The waitlist details show appointment information, such as average participants per day and average wait time, to evaluate branch performance. The appointment information is calculated for only the days that had drop-in customers in the previous month. For example, if a service territory’s waitlist was active for 25 days in the previous month and the branch had customer check-ins on 20 out of 25 days, the appointment information is calculated only for the 20 days.
- To activate a waitlist, turn on Status.
- To reload the list of waitlist participants in the waitlist, click ![Refresh icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_icon_refresh.jpg).
    
    Each waitlist refreshes automatically until you check-in 10 customers. After 10 entries, refresh the list manually.
- To open the waitlist participant record, click the record name.
- You can select one of these options.
    
    - **Move to first in the waitlist**
    - **Move to last in the waitlist**
    - **Mark as No Show**
    - **Remove Selected Service Resource**
- Lobby Management shows appointments and participants for the current day only.

![The Lobby Management tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_lobby_management_tab_latest.png)