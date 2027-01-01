---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89f1e10536e6224a6cd747fa48f6d63ce69c98bac88f3302fcbf8276722045a5
title: Change an Actionable List Member Status and View Appointment Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_view_status_and_appt_details_for_alms.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_view_status_and_appt_details_for_alms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2eaf119ff56d835b868c7261a1a0dc12a582f38b674e3e4fc27232933c7d5149
description: After a service resource shares their availability with the actionable list members, Salesforce Scheduler updates their status. If the status isn’t updated automatically, you can update it manually. You can also view the appointments a customer creates using the appointment invitation.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Change an Actionable List Member Status and View Appointment Details

After a service resource shares their availability with the actionable list members, Salesforce Scheduler updates their status. If the status isn’t updated automatically, you can update it manually. You can also view the appointments a customer creates using the appointment invitation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6311e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6311e66 ">To view and edit an actionable list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6311e66 ">Read in the Actionable List, Actionable List Definition, Actionable List Member, and
              Actionable List Member Status objects</td>

          </tr>
        </tbody>
      </table>

1. On the Actionable List tab, select an actionable list.
2. To change the status of an actionable list member, click ![Quick action dropdown icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_icon_quick_action_dropdown.png), and then click **Change Status**.
    1. Select a status.
    2. Save your changes.
3. To view the list of appointments booked using the invitation URL shared with an actionable list member, click ![Quick action dropdown icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_icon_quick_action_dropdown.png), and then click **View Appointment Details**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Service appointments booked by the Lead records are not captured in the Appointment Invitation Details pop-up.