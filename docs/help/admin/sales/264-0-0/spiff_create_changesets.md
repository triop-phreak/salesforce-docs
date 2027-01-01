---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3508f50784cb1c8b3e119352d98b3ceda467f77af762268ca9e56f724450f4d7
title: Create a Change Set in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_create_changesets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_create_changesets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7be8ec399233c92c5a86d420008c336bfcb07c368ab8b1067a41b0a1373b3042
description: Use a change set to deploy updates from a sandbox to your production or parent environment.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create a Change Set in Salesforce Spiff

Use a change set to deploy updates from a sandbox to your production or parent environment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88052e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88052e81 ">To create change sets in Salesforce Spiff:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88052e81 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Change Sets: View</li>

                <li>Change Sets: Create</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

A change set is a package of configuration changes—such as additions, updates, or deletions—that you’ve made in your sandbox. Select a specific change or a group of changes to deploy to a parent environment. You can include up to 2,000 changes in a change set. However, a smaller change set is easier to maintain and deploy.

1. In the parent environment, from your list of environments (1), select a sandbox.
    
    This list appears only if you have access to more than one environment.
    
    ![Spiff Welcome dashboard highlighting the environments list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_env_list.png)
2. In the sandbox, change, add, or delete custom report metadata, commission logic, commission logic, or statement configuration.
    
    **Note:** Statement configuration is the statement layout for a plan. It includes metric tiles and tile order, payout rule order and descriptions, table columns, the default column sort, column tooltips, and rule metrics. Rule metrics include descriptions, display order, and the option to hide a metric when it has no value. See [Customizing Statements in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_statement_design.htm&release=264.0.0&type=5 "Admins can customize the information shown in rep statements in Salesforce Spiff. Modify the metrics that are included in statements, change display names, freeze columns and adjust column widths on payout rule tables, and add some fun to the experience with emojis. Every rep on the same plan has the same statement layout, so editing a statement for a rep applies changes to everyone on the plan.").
3. Save your changes.
4. Click **View Changes**.
    
    This list shows the changes that you haven’t submitted to the parent environment. Click the change set dropdown to view more information about the changes, and hover over the change set icon to see the type of change.
5. To find specific changes in the sandbox, click **Filter** (1).
    
    ![Spiff View Changes Filter button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_view_change_filter.png)
6. Select the changes to include in the change set.
7. Enter a name for the change set and an optional description.