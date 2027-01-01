---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05aa01bc557293157b8c9be4de38962e1f24c8ce117b0f5df2646edf5525a2ff
title: Obligation Reports and Statement Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_report_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_report_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 195994f51633b9d460ef219663b8736abeb708bd8c22f2d4f837965d01688429
description: The statement report provides a general overview of your data in Salesforce Spiff. The obligation report shows a more detailed look at specific obligations. You can add any field or calculation shown in a statement or used in Spiff logic to these reports.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Obligation Reports and Statement Reports

The statement report provides a general overview of your data in Salesforce Spiff. The obligation report shows a more detailed look at specific obligations. You can add any field or calculation shown in a statement or used in Spiff logic to these reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Obligation Report

Obligations are commission amounts owed to your reps, according to the payout rules. Spiff calculates these obligations in two different ways, according to the rule type in Designer.

- For a line-by-line rule, Spiff calculates an obligation line by line for every record. For example, a commission is due for each new business or expansion deal closed in a period. Line-by-line rules can have many obligations and as many records for that rule as there are obligations.
- For a lump-sum rule, Spiff calculates one obligation amount for the payout rule‌. For example, ‌reps earn a quarterly bonus for hitting their defined targets. One obligation is calculated because the commission amount isn’t earned deal-by-deal or by line item. Lump-sum rules show only one record per rule per rep on the report.

If the payout rule is a line-by-line rule, you can include in your report any data or attributes associated with those obligations, such as the close date of the deal, the deal amount, and the deal commission rate.

We recommend that you add the Payout Rule Name column to obligation reports.

## Statement Reports

The statement report is for users who want access to data from the statement, such as the total commission amount for the period or other summary or statement metrics. You can have other customized metric cards at the top of your rep statements. You can include these metrics in statement reports.

Rep statements often show key metrics on one or more of your payout rules. You can also include these metrics in a statement report.

Additionally, if you have top-level adjustments or draws, you can add a field to include this data in your report.

You can add any summary information from the rep statements as a field on the report.

#### See Also

- [Line-By-Line Rule Examples](https://help.salesforce.com/s/articleView?id=sales.spiff_rules_line_by_line.htm&release=264.0.0&type=5 "Payout rules let you create calculations that determine how your reps earn a commission. Line-by-line rules calculate a commission amount by applying a calculation to each item in a data filter such as a deal or an opportunity. Calculation output from each item is summed to get the total for the rule.")
- [Lump-Sum Rule Examples](https://help.salesforce.com/s/articleView?id=sales.spiff_rules_lump_sum.htm&release=264.0.0&type=5 "A lump-sum rule pays out one obligation amount that you define with calculations. The final payout calculation comes from a single cell in a worksheet. Worksheets contain formulas that have a single value, either entered directly or as the result of a formula.")