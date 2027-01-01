---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ed01786470d8c0f5719499e1215948c79ee65861bc7edfb1107de58b18ab1ac
title: Considerations for Assigning Units Based on Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_design_assignment_rules_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_design_assignment_rules_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 618d6c6cbfe3f5366035a4eafe856c649fc1a06666190ad55c9c6c394c124775
description: Handle assignment conflicts and errors so that every account belongs to the most suitable rep when you create, update, and run assignment rules in Territory Planning.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Assigning Units Based on Rules

Handle assignment conflicts and errors so that every account belongs to the most suitable rep when you create, update, and run assignment rules in Territory Planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

When you run assignment rules and publish territory models, conflict logs in CSV files provide details about account assignments that can require your attention.

## Unlocked Units

If any unlocked units don’t meet assignment rule criteria, Territory Planning doesn’t assign them to territories. Conflict logs provide details about account assignments that don’t match rules.

To avoid conflicts and errors, assign each unlocked unit to a territory manually and then lock them. When you publish your model to Sales Territories, select the option to publish manual assignments.

## Assignment Rules

When you run assignment rules:

- Territory Planning assigns each unit to one territory. For units that match criteria for multiple territories, Territory Planning assigns them to a territory based on its order in the hierarchy.
- Sales Territories, however, can assign certain accounts to multiple territories depending on the criteria in your assignment rules.

Conflict logs provide details about account assignments that can result in multiple territory assignments.

To avoid conflicts and errors, adjust assignment rules so that they’re more restrictive and reduce the likelihood that units match criteria for multiple territories.

## Rules Imported from Sales Territories

If you import rules from Sales Territories, and the field values for those rules don’t match Salesforce field values exactly, the values don't appear in the rules within Territory Planning.

For example, Sales Territories includes the Industry rule with the field value **agriculture**. But the corresponding field value in Salesforce and Territory Planning is **Agriculture**. The value doesn’t appear as an available selection for the Industry rule in Territory Planning.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)

Important Territory Planning doesn’t support multi-select picklists. If you have multi-select picklist rules in Sales Territories, those rules aren’t imported.

To avoid conflicts and errors, in Sales Territories, confirm that field values for rules match Salesforce field values exactly.

## Postal Codes

Some units’ postal codes in Territory Planning can differ from the corresponding accounts’ postal codes in Salesforce records. Territory Planning determines postal codes based on each unit’s latitude and longitude coordinates.

To avoid conflicts and errors, publish to the Sales Territories planning model, and then run assignment rules. That way, you can analyze assignment results.

## Rules Published from Territory Planning

Rules that you publish from Territory Planning can affect assignments for all accounts in Salesforce—not just the ones in your datasets.

To avoid conflicts and errors, publish to the Sales Territories planning model, and then run assignment rules. That way, you can analyze assignment results.