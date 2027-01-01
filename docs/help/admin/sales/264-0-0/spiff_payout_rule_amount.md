---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b05326e0c859044b423da91d74f74df24931c0a4c84dd69d842a1efb8dda335
title: Assign a Payout Amount to a Payout Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_payout_rule_amount.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_payout_rule_amount.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a76f54e6489e0baf9ec8efc406bd91b552028d249582ae7c1755099afdbc812
description: The calculations for a payout rule come from a datasheet or worksheet, depending on the requirements of the rule.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Assign a Payout Amount to a Payout Rule

The calculations for a payout rule come from a datasheet or worksheet, depending on the requirements of the rule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89747e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89747e77 ">To edit a payout rule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89747e77 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Designer Configuration: Manage</p>
            </td>

          </tr>
        </tbody>
      </table>

In a datasheet, you can select a data filter and create line-by-line calculations. Create datasheets at the top level or within a plan or folder. To create a datasheet within a specific location, click the three dots on the left panel and select **New Datasheet**.

1. From a commission plan in Designer, click Payout Amount on the payout rule.
2. Review and select the corresponding datasheet or worksheet and the payout amount calculation.

#### See Also

- [Create a Datasheet in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_datasheets_create.htm&release=264.0.0&type=5 "Analyze your data in new ways when you create and apply calculations to a specific set of filtered data.")
- [Create a Worksheet in Salesforce Spiff and Add a Calculation](https://help.salesforce.com/s/articleView?id=sales.spiff_worksheets_and_calculations_create_add.htm&release=264.0.0&type=5 "Define and manage sales compensation plans and determine the payouts based on those plans. Worksheets and calculations ensure that sales compensation is accurately and fairly distributed, aligning with the organization's goals and motivating the sales team.")