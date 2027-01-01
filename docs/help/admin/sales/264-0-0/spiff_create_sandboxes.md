---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f2afbede960b28c312116af7ab09908a105995455c07c2b1b4bc3b986bd244b
title: Create a Sandbox in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_create_sandboxes.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_create_sandboxes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c230720c3b3808de09cfcbdaef37ebfa2a32a31478b102808a71b366526ec14e
description: Create a sandbox to test new features without affecting your production environment. The sandbox replicates the parent environment’s features, custom roles, underlying rules, and reporting structures, but it doesn’t include users, assignments, statements, connector secret keys or other sensitive data, or synced transactional data. You can create two sandboxes for each production environment.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create a Sandbox in Salesforce Spiff

Create a sandbox to test new features without affecting your production environment. The sandbox replicates the parent environment’s features, custom roles, underlying rules, and reporting structures, but it doesn’t include users, assignments, statements, connector secret keys or other sensitive data, or synced transactional data. You can create two sandboxes for each production environment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54469e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54469e81 ">To create a sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54469e81 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Sandboxes: Manage</p>
            </td>

          </tr>
        </tbody>
      </table>

Spiff clones Quota Types from the parent environment when you create a new sandbox. Spiff copies Quota Types from the parent environment with matching IDs, so formula references resolve correctly after deployment. Quota Types created directly in the sandbox don't have a matching ID in the parent and can't be deployed via change set.

1. In your parent environment, go to Admin and select **Settings**.
2. Under Environments, select **Sandboxes**.
3. Click **Add Sandbox**.
4. Select your source for the data and configuration.
    
    You can clone logic from a production environment or an existing sandbox.
5. Follow the prompts to create your sandbox.

If your organization purchased the Spiff connector in Workato, the Workato window in Data Automation is available in your sandbox. The sandbox uses your production company's Workato account, so you can copy and reuse recipes and connections without re-creating them from scratch.