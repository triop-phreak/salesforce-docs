---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae9cdc0b5c0d784a976aeb98863722724bb251cdefda5578436e4256782136d1
title: Hidden Plans in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_plans_hidden.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_plans_hidden.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d95923b0954b3c50e00d921724f17d630390e0a4268dac4f98b77fd341ff7f01
description: In Salesforce Spiff, create plans that are visible only to certain users so that you can generate reports, experiment with new rules, perform mid-year changes, or prepare plans in advance.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Hidden Plans in Salesforce Spiff

In Salesforce Spiff, create plans that are visible only to certain users so that you can generate reports, experiment with new rules, perform mid-year changes, or prepare plans in advance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

![Hidden plan toggle and icon on a plan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_plans_hidden.png)

- Plans are hidden by default when you create them.
- Commission payouts calculated in hidden plans aren't visible to reps.
- When a plan is hidden, an icon appears wherever the plan is referenced.
- Assign reps to multiple plans, including hidden plans.
- Hidden plans show a $0.00 value for commissions for all reps.
- When you're ready for a plan to be available to all assigned reps for applicable statement periods, unhide the plan.

Hidden plans are visible only to users with one of these privileges. They can see calculated payout rules for hidden plans when they view a rep's statement.

- The default Company Admin role
- The default Finance role
- A custom role with the Statements: View Hidden permission turned on