---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2176c5f6a0385abb3d3cdec3a253ba172a099b641300fdef6f5c7430c17cade8
title: Delete a Sandbox in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_delete_sandboxes.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_delete_sandboxes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e928236a65d831c9a3dacb359755f409104130cfac0db65f7ad5c79fe79ed5df
description: Deleting a sandbox permanently removes all data in the sandbox. You can’t delete a sandbox that has a subordinate sandbox.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Delete a Sandbox in Salesforce Spiff

Deleting a sandbox permanently removes all data in the sandbox. You can’t delete a sandbox that has a subordinate sandbox.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68653e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68653e81 ">
              <p style="margin-bottom:0;">To delete sandboxes in Salesforce Spiff:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68653e81 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Sandboxes: Manage</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the parent environment, go to Admin and select **Settings**.
2. Under Environments, select **Sandboxes**.
3. Click **Delete Sandbox**, enter the name of the sandbox that you want to delete, and click **Delete**.