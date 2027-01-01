---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6432df4e7580035004891798a7fa6a00728ee990b41723f23dcf6e1c277a5013
title: Set Up Out of Office Settings in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_settings_personal_out_of_office.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_settings_personal_out_of_office.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f7a6a63176dedf25d74e845c10bd9a486d24f3d29338bad74e03b855e71ee07
description: Configure out of office settings to automatically delegate tasks while you’re away in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Set Up Out of Office Settings in Regrello

Configure out of office settings to automatically delegate tasks while you’re away in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d18237e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d18237e39 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d18237e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18237e73 ">To manage personal settings in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18237e73 ">Internal user type</td>

          </tr>
        </tbody>
      </table>

When you're out of office, you can set up automatic task delegation for any new tasks to make sure that your work continues in your absence. Tasks assigned to you before the out-of-office start date stay assigned to you. Delegation of tasks only applies to new tasks.

1. In the navigation sidebar, click your name, and then click **Profile**.
2. For **Out of office**, select **Set as away**.
3. Select the out-of-office start and end dates.
4. Select whether to keep new tasks assigned to you or to delegate tasks to someone else while you’re away.
    - To keep new tasks, select **Keep tasks assigned to me**.
    - To delegate new tasks, select **Delegate assigned tasks**.
5. If you selected to delegate tasks, select the person or team to take your regular tasks and your approval tasks.
    - For Tasks, search for and select the person or team to delegate to.
    - For Approvals, search for and select the person or team to delegate to.
    - Optionally, select to be CC’d on any new tasks.
6. Click **Save**.

During your out-of-office period, Regrello automatically delegates new task assignments to your chosen delegate. When a task is assigned to a user who is out of office, Regrello adds a message to the workflow activity feed notifying the assigner.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_tip.png)

Tip

- If you turn on Out of Office without setting an end date, Regrello uses the current date as the start date and leaves your existing task assignments unchanged.
- To turn off out of office early, go to your profile and deselect **Set as away**, or click **Turn off** in the banner that shows on all workspace pages while you're marked as away.