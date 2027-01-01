---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d5f3cf1849cc1f3bb759e8ae0eca94a1b95388887b0e0e0480329f694142f17
title: Create a Payout Rule from a Payout Amount Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_payout_rule_amount_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_payout_rule_amount_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de9548d49721163496fd5b398778d274d2e104372d95500fe333099013a02d81
description: Create a payout rule from a datasheet or worksheet field, which automatically assigns that field as the payout amount simultaneously.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create a Payout Rule from a Payout Amount Field

Create a payout rule from a datasheet or worksheet field, which automatically assigns that field as the payout amount simultaneously.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55243e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55243e77 ">To create a payout rule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55243e77 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Designer Configuration: Manage</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From a datasheet or worksheet, select the field you want to use as the payout amount for your new payout rule.
2. In the right panel, click **Create Payout Rule**.
3. Name the payout rule, select the plan it belongs to, and set other options as needed.
4. Click **Create**.

The new rule appears in the payout rules of the assigned plan.