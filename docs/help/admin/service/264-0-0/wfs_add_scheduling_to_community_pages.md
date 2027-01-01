---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ecd8a68a55754a06c0fe51a2291d6f2df26484a19711fff8c337400696b2813
title: Add Scheduling to Your Community Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_add_scheduling_to_community_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_add_scheduling_to_community_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92d51057653749857a04deb41cf9416efaa1cbb09be07600187c457bb710d688
description: Add the Appointment Related List component to your community pages.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Add Scheduling to Your Community Pages

Add the Appointment Related List component to your community pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21719e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21719e64 ">To set up community scheduling:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21719e64 ">Customize Application AND Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21719e64 ">To let community users schedule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21719e64 ">Workforce Scheduling for Community Users permission set</td>

          </tr>
        </tbody>
      </table>

The component shows each signed-in user their upcoming and past appointments and lets them launch the scheduling flows.

1. In Experience Builder, open the page where community users manage their appointments.
2. From the component palette, add the **Appointment Related List** component to the page.
3. In the component's properties, set the schedule action to your cloned **Schedule New Appointment** flow, and set the reschedule and cancel actions to your cloned modification flow.
4. Confirm each action passes the flow context **inbound** and resolves the appointment to the signed-in user's account.
5. Publish the site.
6. Sign in as a test community user and confirm that the user can book, reschedule, and cancel an appointment.