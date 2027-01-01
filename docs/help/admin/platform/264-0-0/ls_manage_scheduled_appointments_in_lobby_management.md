---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ff5996e546682455cdc222c40593385a3a367fff74036e027468b5b437cb458
title: Manage Scheduled Appointments Using Lobby Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_manage_scheduled_appointments_in_lobby_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_manage_scheduled_appointments_in_lobby_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a2370b1e6034250433a15412b023301178a4d69adf8276f86efe791b5287858
description: In lobby management, the Scheduled Service Appointments list shows current, upcoming, and past appointments. Use various options in the Scheduled Service Appointments list to view and manage appointments scheduled for a day.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Manage Scheduled Appointments Using Lobby Management

In lobby management, the Scheduled Service Appointments list shows current, upcoming, and past appointments. Use various options in the Scheduled Service Appointments list to view and manage appointments scheduled for a day.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44711e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44711e67 ">To run appointment flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44711e67 ">Run Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44711e67 ">To create and modify appointments in Salesforce Scheduler:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44711e67 ">
              <ul>
                <li>Read, Create, and Edit on service appointments</li>

                <li>Read on accounts, contacts, operating hours, service resources, service
                  territories, work types, and work type groups</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

An appointment card in the Scheduled Service Appointments list shows the associated work type group and the assigned service resource. If the service appointment is a multi-resource appointment, the card shows the primary service resource by default. The service appointment card also shows:

- An icon when the scheduled appointment start time and wait time duration threshold have passed, but the customer hasn’t arrived at the service territory. (1)
- Wait time in red when the customer has checked-in, and the scheduled appointment start time and the wait time threshold have passed, but the service resource hasn’t attended to the customer. (2)

![Scheduled Service Appointments list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_scheduled_srvc_appointments.jpg)

- To open the service appointment record, click the parent record name (3).
- To check in the customer when they arrive at the branch, click **Check in** (4).
- To change the date and time of a service appointment, click **Reschedule Service Appointment** (5).
- To change the service resource assigned to a service appointment, click **Reassign Service Resource** (6).
- To cancel the service appointment when the customer isn’t available, click **Mark as No-Show** (7).