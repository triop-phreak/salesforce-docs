---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5400a22f8280bf70021ae9c1156a4feac092eebececb9eca1f879e3250e32764
title: Refresh Pricing, Rating, and Product Qualification Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_refresh_revenue_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_refresh_revenue_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70236aacc3916b6270b80bec71616d67885cc16ed52ec250f6edc28957e1bacd
description: Keep quotes and orders aligned with source-data changes through on-demand or scheduled rule refreshes.
products:
  - Revenue Cloud
release: "264"
---
# Refresh Pricing, Rating, and Product Qualification Rules

Keep quotes and orders aligned with source-data changes through on-demand or scheduled rule refreshes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Source-data changes, such as price book entries or rate card entries, aren't reflected in quotes and orders until the related rules are refreshed. These optional bundles in Revenue Design Foundations provide a screen flow and a schedule-triggered flow for each ruleset.

The screen flow refreshes rules on demand after making changes so users can work with updated pricing, rates, and product qualification rules. The schedule-triggered flow refreshes rules at regular intervals without manually starting each refresh.

The bundles cover these rulesets.

- Pricing Rules Refresh refreshes active pricing rules.
- Rating Rules Refresh refreshes active rating rules.
- Product Qualification Rules Refresh refreshes active product qualification, product category qualification, catalog qualification, and standard tax rules.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Install and evaluate the bundles in a sandbox. Activate only the flows that match the rules that your business uses.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

A pricing admin changes a price book entry and runs Refresh Pricing Rules Based on User Selection for all active pricing rules. After the refresh finishes, a new quote uses the updated price.

- **[Rules Refresh Components](https://help.salesforce.com/s/articleView?id=ind.rev_acc_rules_refresh_components.htm&release=264.0.0&type=5)**  
    Each rules refresh accelerator bundle installs a screen flow and a scheduled-trigger flow.
- **[Configure Rules Refresh Components](https://help.salesforce.com/s/articleView?id=ind.rev_acc_configure_rules_refresh.htm&release=264.0.0&type=5)**  
    Make refresh flows available to users, set refresh schedules, and customize rule filters, selection screens, and error handling.