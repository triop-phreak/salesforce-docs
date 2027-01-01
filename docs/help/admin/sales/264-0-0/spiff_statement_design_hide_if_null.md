---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79f285eea63aa1fd250c6ca1db9381f3c99861d3c90739a2c44fbff5729df33e
title: Hide Empty Metrics from a Rep’s Statement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statement_design_hide_if_null.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statement_design_hide_if_null.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6947568b718c9bec5332eaf320e6a47ee67659ef8ba3a0a8c6452f51f7c68dc
description: Simplify the information shown in a statement in Salesforce Spiff so that sales reps and managers can focus on key details. If a statement metric doesn’t produce a value during the statement period, hide the metric so that the resulting statement shows only meaningful values.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Hide Empty Metrics from a Rep’s Statement

Simplify the information shown in a statement in Salesforce Spiff so that sales reps and managers can focus on key details. If a statement metric doesn’t produce a value during the statement period, hide the metric so that the resulting statement shows only meaningful values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18900e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18900e78 ">To edit metrics in a statement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18900e78 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Statements: Edit</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From a rep’s statement, click **Edit**.
2. Click the three dots menu in one of these locations and select **Add Tooltip Description**.
    - Metric tile at the top of the statement
    - Key Metrics and Data card in a payout rule
3. Save your changes and refresh the statement.

After you turn on this option, the tile or card shows a label, Hidden if null. This option is dynamic. If the tile or card has this option turned on, it’s hidden only during statement periods when there’s no value to show.

To turn off this option, click the three dots menu again and select **Show Metric If Null**.

#### See Also

- [Add and Edit Payout Rule Metrics](https://help.salesforce.com/s/articleView?id=sales.spiff_statement_design_payout_rule_metrics.htm&release=264.0.0&type=5 "Motivate reps by giving them insight into payout rules. Reps learn what deals to focus on at the end of the month or statement period when they see key metrics and data such as quarterly quota and commission. Changes to rule metrics apply to all statements on the same plan.")