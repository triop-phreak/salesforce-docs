---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9e6254be3d408292f042e00aeaaf48c848139cd5cdee173fa46424aefbcea62
title: Edit a Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_edit_a_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_edit_a_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ad9071a0a94e45897bc6367838b59ac7d3c82dca9bfa00db86f33cadda85395
description: Edit a scope to update its template or to add or change access rules. Editing reopens the same builder stages and shows the scope's current settings.
products:
  - Salesforce Platform
release: "264"
---
# Edit a Scope

Edit a scope to update its template or to add or change access rules. Editing reopens the same builder stages and shows the scope's current settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d4236e91">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4236e91 ">To edit a Scope</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4236e91 "><code>ManageAgenticIdentity</code></td>

          </tr>
        </tbody>
      </table>

If you select a different template, the new template replaces the scope's base access and exceptions. One scope can serve several agents. An edit changes what every assigned agent can access on its next call. Before you save, open the **Used by** tab on the scope's page to see which agents the change affects.

1. Under Secure in the navigation menu, click **Agent Access**.
2. Click the name of the scope that you want to edit. The scope's detail page opens with an Overview tab and a Used by tab.
3. Optionally, to see which agents the change affects, click the **Used by** tab.
4. Click **Edit**. The scope builder opens with the scope's current values populated.
5. Update the scope settings, and click **Next** after each step.
    1. Details: Change Scope Name or Description
    2. Base Access: Select **Block most data access by default**, or **Allow most data access by default**, or **Create from scratch**.
    3. Exceptions: Add objects, switch an object's Create, Read, Edit, or Delete status between Allowed and Blocked, Expand the field list for an object and switch a field's Read status between Visible and Hidden. To restore fields to the object's access level, click **Reset to Object**.
6. Click **Next**.
7. Review the base access and exceptions, and then click **Save Changes**.
    
    To assign a different scope to an agent, see [Modify a Scope](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_change_scope.htm&release=264.0.0&type=5 "For a third-party agent that has a scope, you can change the assignment to a different scope that fits the use case.").