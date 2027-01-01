---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2bd97491423847452ecdf19ab20064e7813aa5d8c85ca7468cd468856ac8c91
title: Rules Refresh Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_rules_refresh_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_rules_refresh_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e02c4832ab65cd14bfddafde0a432b8067c13a8259343322c38eedb9e9ec837f
description: Each rules refresh accelerator bundle installs a screen flow and a scheduled-trigger flow.
products:
  - Revenue Cloud
release: "264"
---
# Rules Refresh Components

Each rules refresh accelerator bundle installs a screen flow and a scheduled-trigger flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Installed Flows

All flows ship in the inactive state. Scheduled flows are set to run daily at 00:30 AM. Activate a flow only for the ruleset that you want to refresh. A refresh is submitted for processing and doesn't finish while the screen is open.

   
| Bundle | Flow | Flow Type | Active Rules Included |
| --- | --- | --- | --- |
| Pricing Rules Refresh | Refresh Pricing Rules Based on User Selection | Screen | Pricing and pricing discovery rules |
| Pricing Rules Refresh | Refresh Pricing Rules Based on Schedule | Scheduled-trigger | Pricing and pricing discovery rules |
| Rating Rules Refresh | Refresh Rating Rules Based on User Selection | Screen | Rating and rating discovery rules |
| Rating Rules Refresh | Refresh Rating Rules Based on Schedule | Scheduled-trigger | Rating and rating discovery rules |
| Product Qualification Rules Refresh | Refresh Product Qualification Rules Based on User Selection | Screen | Product qualification, product category qualification, catalog qualification, and standard tax rules |
| Product Qualification Rules Refresh | Refresh Product Qualification Rules Based on Schedule | Scheduled-trigger | Product qualification, product category qualification, catalog qualification, and standard tax rules |

A screen flow asks whether to refresh all active rules in that set or specific rules. Specific rules appear with Name, Usage Type, Last Refreshed, and Status. The scheduled flow always refreshes all active rules in its set.