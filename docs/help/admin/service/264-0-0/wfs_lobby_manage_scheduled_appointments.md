---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cf3f674ac5f685f3df711c0b213d5aebd51519bf43190f6ab7865613445be93
title: Manage Scheduled Appointments Using Lobby Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_lobby_manage_scheduled_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_lobby_manage_scheduled_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9959fbac03f5f71a9e721b45b8317592e3cd6ce555e147bd94b00c2ab6854362
description: In lobby management, the Scheduled Service Appointments list shows current, upcoming, and past appointments. Use various options in the Scheduled Service Appointments list to view and manage appointments scheduled for a day.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Manage Scheduled Appointments Using Lobby Management

In lobby management, the Scheduled Service Appointments list shows current, upcoming, and past appointments. Use various options in the Scheduled Service Appointments list to view and manage appointments scheduled for a day.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23213e62">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23213e62 ">To run appointment flows:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23213e62 ">Run Flows</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23213e62 ">To create and modify appointments in Workforce Scheduling:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23213e62 ">Read, Create, and Edit on service appointments; Read on accounts, contacts, operating hours, service resources, service territories, work types, and work type groups</td>

        </tr>
      </tbody>
    </table>

An appointment card in the Scheduled Service Appointments list shows the associated work type group and the assigned service resource. If the service appointment is a multi-resource appointment, the card shows the primary service resource by default. The service appointment card also shows:

![The Lobby Management page for the WS New York Territory showing the Scheduled Service Appointments list, which has Past, Current, and Upcoming sections. Three Global Media appointment cards for the WS Installation work type are listed under the Upcoming section, grouped by the time ranges 7 AM - 8 AM, 9 AM - 10 AM, and 11 AM - 12 PM. Each card shows the assigned service resource WS Resource - West, the appointment time, the status Not yet checked in, and a Check In button with a dropdown. The dropdown on the first card is open and shows Change Time Slot and Mark as No-Show.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_lobby_scheduled_appointments_list.png)

- To open the service appointment record, click the parent record name.
- To check in the customer when they arrive at the branch, click **Check in**.
- To change the date and time of a service appointment, click **Change Time Slot**.
- To cancel the service appointment when the customer isn’t available, click **Mark as No-Show**.