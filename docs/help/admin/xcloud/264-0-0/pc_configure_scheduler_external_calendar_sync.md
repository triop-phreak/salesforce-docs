---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06408fbf16efea089f7c4f58fbad892fa83851fb08f5ef8a9819257e982a9fe6
title: Configure Salesforce Scheduler for External Calendar Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_configure_scheduler_external_calendar_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_configure_scheduler_external_calendar_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1776a2ba7889028e4b566971a82413518545d49677d54fd927f66db640bece03
description: Include your partner users' connected external calendars when Salesforce Scheduler calculates available appointment times.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Configure Salesforce Scheduler for External Calendar Sync

Include your partner users' connected external calendars when Salesforce Scheduler calculates available appointment times.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d13276e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13276e69 ">To create or update permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13276e69 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13276e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13276e69 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

[Configure Einstein Activity Capture for partner users](https://help.salesforce.com/s/articleView?id=xcloud.pc_configure_eac_partner_calendar_sync.htm&release=264.0.0&type=5 "Create a dedicated configuration so that external partner users can connect their calendars for appointment scheduling."), and [add the Connected Accounts component to the partner Experience Cloud site](https://help.salesforce.com/s/articleView?id=xcloud.pc_add_connected_accounts_partner_site.htm&release=264.0.0&type=5 "Add the Connected Accounts component so that partner users can authorize Google or Microsoft accounts for Einstein Activity Capture calendar sync.").

A scheduling policy controls whether Salesforce Scheduler considers calendars that partner users connect through Einstein Activity Capture.

1. Create or update the permission set that gives partner users access to Salesforce Scheduler.
2. Assign the permission set to each partner user who provides appointment availability.
3. From **Setup**, in the **Quick Find** box, enter Scheduling Policies, and then select **Scheduling Policies**.
4. Create a scheduling policy for partner appointments.
5. Select **External Calendar Integration Using Einstein Activity Capture**.
6. Save the scheduling policy, and record its API name.
7. Open the scheduling flow that your customer booking experience uses.
8. Set the scheduling policy input variable to the API name of the scheduling policy.
9. Save and activate the flow.
10. **Optional:** To add appointments to the Salesforce calendar, give partner users access to edit events and tasks.