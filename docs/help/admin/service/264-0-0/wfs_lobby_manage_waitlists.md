---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 924062c5d9d3557263e736f1d29c16b71f0f67abc013181b9ad76c384cbd2ede
title: Manage Waitlists and Walk-In Appointments in the Lobby Management Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_lobby_manage_waitlists.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_lobby_manage_waitlists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21ac4c7f2b10471bb9046d8048ae465faa59bd36254d88e2892e2f769eda3753
description: Using lobby management, greeters can view and manage waitlists.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Manage Waitlists and Walk-In Appointments in the Lobby Management Tab

Using lobby management, greeters can view and manage waitlists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7196e62">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7196e62 ">To view waitlists, check in customers, and create appointments:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7196e62 ">Workforce Scheduling Lobby Greeter</td>

        </tr>
      </tbody>
    </table>

- On the Lobby Management tab, greeters can check all the available service territories, view the active and inactive waitlists, and refresh the available waitlists.
    
    Each waitlist shows the total number of waitlist participants and the total appointment duration. The total appointment duration is the sum of estimated durations of work types associated with service appointments. Workforce Scheduling updates the total appointment duration when a greeter adds a customer to the waitlist.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note If there are no waitlists created for a service territory, the lobby management tab shows only the Scheduled Service Appointments list.
- To view the waitlist details, click .
    
    The waitlist details show appointment information, such as average participants per day to evaluate branch performance. The appointment information is calculated for only the days that had walk-in customers in the previous month. For example, if a service territory’s waitlist was active for 25 days in the previous month and the branch had customer check-ins on 20 out of 25 days, the appointment information is calculated only for the 20 days.
- To reload the list of waitlist participants in the waitlist, click .
    
    Each waitlist refreshes automatically until you check in 10 customers. After 10 entries, refresh the list manually.
- To open the waitlist participant record, click the record name.
- You can select one of these options.
    - **Move to first in the waitlist**
    - **Move to last in the waitlist**
    - **Mark as No Show**
    - **Remove Selected Service Resource**
- Lobby Management shows appointments and participants for the current day only.

![The Lobby Management page for the WS New York Territory with three columns. The Scheduled Service Appointments list on the left shows two Acme appointments under Upcoming, one checked in and one not yet checked in. The WS Lobby - New York Walk-In waitlist in the center is active and shows one participant, WS Customer Pied Piper, with a check-in time. The CX Downtown Branch waitlist on the right is inactive and shows an Activate Waitlist button. A Show Waitlists dropdown set to All waitlists appears at the top right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_lobby_management_tab.png)