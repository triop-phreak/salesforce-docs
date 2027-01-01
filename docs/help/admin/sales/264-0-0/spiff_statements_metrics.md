---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a2470d35d6c61f04849cfb942d56b88b13cae8c2bfabe91e67464aa52529851
title: Default Top-Level Metrics in a Rep's Statement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statements_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statements_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 236b81ad492601b2894d55d97477ee4e0221d39094c780d1039bfe41ef63d2e3
description: At the top of a rep's statement in Salesforce Spiff, the Total Commissions, Commission Trend, and Commission Breakdown metrics are available by default.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Default Top-Level Metrics in a Rep's Statement

At the top of a rep's statement in Salesforce Spiff, the Total Commissions, Commission Trend, and Commission Breakdown metrics are available by default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Total Commissions

A rep's statement lists the total commission amount for the period, which is the result of adding the commission totals of each payout rule. The number also includes any manual adjustments or manual draws. The statement shows when it was most recently calculated, so reps and admins can see how up-to-date the information is. Admins can recalculate an individual statement manually or kick off a global resync to recalculate all unfrozen statements if the Last Calculated timestamp is not as recent as expected.

## Commission Trend

The Commission Trend metric shows a rolling total for the most recent 12-month commission amount. This value isn't a year-to-date or fiscal year-to-date total. This metric is useful if your company uses monthly statement periods, but it can’t be customized for other statement period cadences. If your statement periods aren’t a standard monthly cadence, we recommend removing this metric to avoid confusion with reps

## Commission Breakdown

The Commission Breakdown metric helps reps and admins visualize each payout rule's percentage, with respect to the total commission amount for the period. Hovering over any section shows a link to the corresponding rule in the statement's Payout Rules section. This metric is most useful for plans that have more than one payout rule.