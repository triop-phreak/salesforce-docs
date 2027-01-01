---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ee154538ec8c817a71ecba95c1cfe7d7e72eb53a091dcd2f24b8ca69352ed6b
title: Manage User Access to a Salesforce Spiff Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_manage_sandboxes.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_manage_sandboxes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75f14e8ae1879cb733f4ea26735028da04fc3c545db25aae7bcc63ec8840772a
description: Control who can access a Spiff sandbox. You can’t access a sandbox with the Spiff mobile app.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Manage User Access to a Salesforce Spiff Sandbox

Control who can access a Spiff sandbox. You can’t access a sandbox with the Spiff mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21343e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21343e81 ">To manage user access to a sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21343e81 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Sandboxes: Manage </p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the parent environment, go to Admin and select **Settings**.
2. Under Environments, select **Sandboxes**.
3. Next to the sandbox Status field, click the **Provide Access** icon.
4. Select which users to give access to the sandbox.
    
    You can grant access only to users with an active status. Users retain access until you delete the sandbox.
5. Select the user’s role.
6. Click **Add to Sandbox**.