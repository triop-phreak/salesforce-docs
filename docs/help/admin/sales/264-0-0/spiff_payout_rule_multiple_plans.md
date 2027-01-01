---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9546cbc1ccdd2f5f14d2a6fc4eece9b0c99e4cf0f3cc49362d026a72b4bd8fa
title: Considerations for Using Payout Rules in Multiple Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_payout_rule_multiple_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_payout_rule_multiple_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 998020f8fa92ebb4b6a15c7bc4bf960adab90318a7703ec1b5ea59e463bd9380
description: You can use the same payout rule in multiple plans in Salesforce Spiff Designer.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Using Payout Rules in Multiple Plans

You can use the same payout rule in multiple plans in Salesforce Spiff Designer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

- Changing the calculation selected in the payout amount field on one plan changes the payout amount field for all plans.
- Changing the formula selected in the payout amount field on one plan, such as logic and range tables, changes the payout amount field for all plans.
- To change a payout rule in one plan but not other plans, create a payout rule.
- Deleting a payout rule deletes it from all associated plans.
- To delete a payout rule from one plan but not other plans, remove the payout rule.
- If the option to remove a payout rule from a plan is unavailable, the payout rule isn’t used anywhere else and you can delete it safely.
- You can create a payout rule for a plan by using a preexisting payout amount field. Highlight the field to use as a payout amount, and use the Payout Rule menu in the right panel to add the rule.