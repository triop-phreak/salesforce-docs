---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c736c5434f094d96d55b7e74213cd50364f61e91f3e6571368ac4bf96ab04a88
title: Adjust Payout Rule Display in a Rep’s Statement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statements_payout_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statements_payout_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0918bc9af0bc2b42943b770eb3ffd3c8d206cb5271a3c6ccc46e10f6ba37e22a
description: To make sure that reps stay focused on the most important data, you as an admin can change the display of the Payout Rules section of the rep’s statement. Adjust the displayed metrics, the order in which metrics appear, and the columns in the Obligations table.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Adjust Payout Rule Display in a Rep’s Statement

To make sure that reps stay focused on the most important data, you as an admin can change the display of the Payout Rules section of the rep’s statement. Adjust the displayed metrics, the order in which metrics appear, and the columns in the Obligations table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99298e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99298e78 ">To edit a statement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99298e78 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Statements: Edit</li>

                <li>Statements: Recalculate</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Any changes to a rep statement apply to all reps in the same plan.

1. Open the statement you want to adjust and click **Edit**.
    
    ![Edit a payment rule display.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_statements_rep_admin_view_payout_rules_edit.png)
2. To move a payout rule down or up the list, use the payout rule handle (1).
3. To adjust the payout rule display, expand the payout rule.
    1. To change the display order of a metric, use the metric handle (2).
    2. To change the displayed metrics, click **Edit Metrics** (3), turn on the metrics you want to show, and click **Apply**.
    3. To change the columns in the Obligations table of the payout rule, click **Edit Columns** (4) and turn on the columns you want to show. You can also drag columns in the dialog box to change the column order. Click **Apply**.
4. To save your changes, click **Done Editing** (5).
5. Recalculate the statement and refresh your browser.