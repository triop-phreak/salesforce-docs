---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fcb537264978a220bf5de30f381c73d28b604152a76bf423f2d334ee06ce0ba
title: Global Search in Salesforce Spiff Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_designer_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_designer_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b0bf6246daf1a978003f6f9788bd704a0bb664c2b660a7bb281b46cba5b6e00
description: Quickly find any calculation, field, data filter, table, rule, or relationship in Salesforce Spiff Designer.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Global Search in Salesforce Spiff Designer

Quickly find any calculation, field, data filter, table, rule, or relationship in Salesforce Spiff Designer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

![Global search in Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_designer_global_search.png)

- Enter search term (1).
- To return all items that contain any of the letters as your search term but in the same order, turn on **Fuzzy Search** (2). To return only items that exactly match your search term, turn off Fuzzy Search. For example, if you search for Three and Fuzzy Search is on, the function ARRThresholdMet is returned. If Fuzzy Search is off, this function isn't returned.
- To further filter the results, select a specific item type (3).

## Updating Changed Items

If you update syntax in a calculation or data filter and you want to find every item where the previous value was referenced, search for the old syntax. From the results, you can begin making updates.

## Resolving Error Messages

If an error message references a specific field that's causing an issue, search for the field name. From the results, locate the field that you want to fix.