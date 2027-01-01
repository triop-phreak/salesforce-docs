---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e41cb3d29f3cfa1a06386b0a86e8b7a9980cfec579eef232e2d6c29acf40b7f3
title: Delete a Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_delete_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_delete_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04b9474796584eafac547c468342f9088e042b09af15df4edbc8adfc5bdb554f
description: Delete a scope when you no longer need it. After you delete a scope, the third-party agent has the same permissions that each of its users have.
products:
  - Salesforce Platform
release: "264"
---
# Delete a Scope

Delete a scope when you no longer need it. After you delete a scope, the third-party agent has the same permissions that each of its users have.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d6961e91">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6961e91 ">To delete a Scope</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6961e91 "><code>ManageAgenticIdentity</code></td>

          </tr>
        </tbody>
      </table>

If any agents use a scope that you want to delete, assign them a different scope before you continue. See [Modify a Scope](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_change_scope.htm&release=264.0.0&type=5 "For a third-party agent that has a scope, you can change the assignment to a different scope that fits the use case.").

1. Under Secure in the navigation menu, click **Agent Access**.
2. Click the name of the scope that you want to delete.
3. To verify which agents use the scope, select the **Used by** tab. Click **Delete Scope**. A confirmation message appears that lets you know that if you delete a specific scope, you can’t recover it and it will be removed from agents that use it.
4. Click **Delete Scope**.