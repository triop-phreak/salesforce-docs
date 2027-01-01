---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dea1b342dabdad09788543c56f2ef9bbfe70cf139d7ba4212b87b1f6c6699c3a
title: Set Up and Manage Quick Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7673b97d9bd3958e5411874a2a7304be8baf321e63d2552e4965dd858ff9696
description: Set up Quick Actions in the Admin Console to control which actions appear for specific users and locations in the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Set Up and Manage Quick Actions

Set up Quick Actions in the Admin Console to control which actions appear for specific users and locations in the Life Sciences Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d226208e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226208e66 ">To manage quick actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226208e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. Create an action.
    1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
    2. Select **Quick and Custom Action Administration**, and then select **Quick Actions**.
    3. Select **New**.
    4. Enter a label, name, action name, location, and sort order.
    5. If needed, set optional values such as mobile only, sort order, icon, color, associated object, and record type.
    6. In the **SObject** field, select the object where the action is available.
        
        If you leave this field blank, users can see duplicate actions with the same name.
    7. Select the profiles and permission sets that can access the action.
    8. Save your changes.
2. Manage existing actions.
    1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
    2. Select **Quick and Custom Action Administration**, and then select **Quick Actions**.
    3. From the dropdown, select the action.
        
        - Edit: Change the location, sort order, icon, color, associated object, and record type. Or, update the profiles and permission sets that have access to the action.
        - Activate/Deactivate: Turn the action on or off.
        - View Assignments: See a list of profiles and permission sets assigned to the action.
    4. Save your changes.