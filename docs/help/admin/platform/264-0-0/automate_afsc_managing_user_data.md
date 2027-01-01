---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b438a825d27812cbe75d5803ddac18c37956c572ed1136f59be2e0d91b9c481a
title: View, Edit, and Deactivate Users in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_managing_user_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_managing_user_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 642123f7f7267364f2cf2209e541857fd6dfbbc6e8b49235adf523d3e0233ade
description: View, modify, and deactivate user accounts in Regrello.
products:
  - Cross Cloud
release: "264"
---
# View, Edit, and Deactivate Users in Regrello

View, modify, and deactivate user accounts in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d37639e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d37639e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d37639e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37639e73 ">To manage user data in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37639e73 ">Admin role or People Admin role</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note If a user is referenced in a workflow and you make changes to their user account, delete the workflow where they're referenced and create a new workflow.

## View or Edit a User's Account Information

View a user's account details in Regrello. Users can see their own information, but to see the information of other users requires a user have the Admin or People Admin role .

1. In the navigation sidebar, click **Admin**.
2. Click the **People** tab.
3. Click the three dots next to the user that you want to view information for.
4. Click **Edit**.
    
    The user's information opens in a window.
5. If editing, make your changes, and click **Save**.

## Deactivate a User

You can't delete users, but you can deactivate and de-identify them. After deactivating a user, you can't add them to any workflows.

1. In the navigation sidebar, click **Admin**.
2. Click the **People** tab.
3. Click the three dots next to the user that you want to deactivate.
4. Click **Deactivate**.
5. If the deactivated user has tasks assigned to them, reassign those tasks. See the Bulk Edit Tasks from a User's Profile section in [Bulk Edit Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bulk_edit_tasks.htm&release=264.0.0&type=5 "Update assignees, CC recipients, or due dates on multiple tasks at a time from the Tasks page or from a user's profile in Regrello.").
6. Optionally, you can replace the deactivated user's account information with information that renders the user un-identifiable for privacy reasons. To replace the user account information, email agentsupplychain@salesforce.com.