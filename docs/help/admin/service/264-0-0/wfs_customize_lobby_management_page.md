---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49022e373055f4e507ef277399b1734fcb3f956b133d2df769862284b7841d60
title: Customize the Lobby Management Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_customize_lobby_management_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_customize_lobby_management_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 758f4dd0c6cfdf348355ebca6a6e2969956eb13403d187e182ea9f346f003a60
description: Choose which fields you want to show for the service appointment and waitlist participant cards on the lobby management tab. You can also configure the button names and define the wait time durations.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Customize the Lobby Management Page

Choose which fields you want to show for the service appointment and waitlist participant cards on the lobby management tab. You can also configure the button names and define the wait time durations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18099e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18099e64 ">To customize the lobby management page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18099e64 ">Workforce Scheduling Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Click **New**.
3. Select **App Page**, and then click **Next**.
4. Name the page, such as Custom Lobby Management, and then click **Next**.
5. From the Standard pages, select **One Region**, and then click **Done**.
6. From the Standard Components panel, drag Lobby Management onto the canvas.
7. In the right pane, choose how you want to customize the page.
    
     
    | Option | Description |
    | --- | --- |
    | Check In Button Flow for Waitlists | Select a flow to use to check in participants instead of the default check in flow. |
    | Activate Waitlist Button Label | Enter a label for the button to view the details of a waitlist and activate it. Default: View and Activate |
    | Check In Button Label | Enter a label for the button to check in customers with scheduled appointments and walk-in customers. Default: Check in |
    | Wait Time Duration for No Show | Enter the duration in minutes after which the service appointment card shows the Not yet arrived icon. The icon indicates that the scheduled appointment start time and wait time duration have passed, but the customer hasn’t arrived at the service territory. |
    | Wait Time Duration to Reassign Service Resource | Enter the duration in minutes after which the service appointment card shows the wait time in red. Red indicates that the customer has checked in and the scheduled appointment start time and wait time duration have passed, but the service resource hasn’t attended to the customer. |
8. Save your changes, and then click **Activate**.
9. On the Activation: Custom Lobby Management page, click **Lightning Experience**, and then add the page to the Lightning Apps.
10. Save your changes.