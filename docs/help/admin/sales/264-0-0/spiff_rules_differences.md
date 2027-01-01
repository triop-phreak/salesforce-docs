---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c02e20e200669c691866b3d007cbf7d44314ec1bac2fd32f1370a1d87cf59216
title: Differences Between Line-By-Line and Lump-Sum Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_rules_differences.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_rules_differences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9981b7cfdfc8275fb15132e727406872b4b72dcf2e2eb58861d999ca565685ef
description: In Salesforce Spiff Designer, you can build line-by-line rules or lump-sum rules. The rule type affects functionality on the commission statement and reporting options.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Differences Between Line-By-Line and Lump-Sum Rules

In Salesforce Spiff Designer, you can build line-by-line rules or lump-sum rules. The rule type affects functionality on the commission statement and reporting options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

For most commission use cases, we recommend line-by-line rules that calculate a commission for every deal and opportunity in a commission period. Lump-sum rules are useful for occasions when an aggregated payout or a single lump-sum payment is necessary, such as when a rep earns a flat bonus for hitting a certain number of meeting targets.

Review these differences between line-by-line and lump-sum rules.

  
| Consideration | Line-by-Line Rule | Lump-sum Rule |
| --- | --- | --- |
| Rule usage | Calculates a commission amount for each element in a set of entries such as deals, line items, and opportunities. Sum the amount, such as a value being calculated for each row in a Microsoft Excel spreadsheet or a commission for every deal that is closed, to get the total commission for the rule. | Calculates a commission based on the given criteria and sums a field from a data filter or list. The calculation isn't applied to each item of filtered data. |
| Data filter usage | Data filter required. | Data filter not required. |
| Commission total | Calculates the sum of the output values for each record. If your commission calculation comes from a datasheet, that calculation applies to a collection of records from your data filter. | Calculates a single commission amount. |
| Report usage | Allows for granular data such as commission earned per deal and close date. | Doesn't allow for line item and deal-specific data because a commission amount isn’t calculated at the line-item level. |
| Rep tracing | Supports tracing the calculations for every line on their statement. | Supports tracing only the payout amount for the rule itself. |