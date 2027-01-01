---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3c3cbe9a91bbac2dee31dcff55d0cfd41a12e20d8667905994b49d1a8eb3292
title: Freeze and Resize Columns on Payout Rule Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statement_design_column_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statement_design_column_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa8cb648a630b62f39986d8daca409798e3a39bdf890550d7d88441e03756cf2
description: Set the default column layout for payout rule tables on statements. Freeze columns to keep them visible while reps scroll, and set column widths to match the data in each column. Layout changes apply to all reps on the same plan.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Freeze and Resize Columns on Payout Rule Tables

Set the default column layout for payout rule tables on statements. Freeze columns to keep them visible while reps scroll, and set column widths to match the data in each column. Layout changes apply to all reps on the same plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50769e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50769e78 ">To set the default column layout for a payout rule table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50769e78 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Statements: Edit</p>
            </td>

          </tr>
        </tbody>
      </table>

Reps can also adjust column widths and freezing during their own session, but their changes aren't saved. When reps return to the statement, the layout reverts to the admin-configured default.

1. From a rep's statement, click **Edit**.
2. Expand a payout rule.
3. To freeze a column, click the three dots in the column header and select **Freeze up to this column**.
    
    To unfreeze columns, click the three dots in the column header and select **Unfreeze column**.
4. To resize a column, drag the right edge of the column header to the width you want.
5. Click **Done Editing**.
    
    Your column layout changes are saved as the default for all reps on the plan.