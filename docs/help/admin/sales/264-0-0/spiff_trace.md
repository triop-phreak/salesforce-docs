---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3934a134fc39951203a25f22c690e0cdbe2935de4461780a0dae40b26381d461
title: Capture Trace View in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_trace.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_trace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 584d156fb8d21b14c872ee3ba5cfcba7b3f271ae94a652c717f5d4a10b390fd5
description: Admins and reps in Salesforce Spiff can visualize how metrics, rule totals, and deal amounts are calculated in statements. In trace view, also called Capture Trace, users can click into a highlighted item and view more details. Tracing calculations in Spiff helps you debug calculations, test new calculations, provide transparency, or conduct an audit. Admins can turn off trace for some items in Designer.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Capture Trace View in Salesforce Spiff

Admins and reps in Salesforce Spiff can visualize how metrics, rule totals, and deal amounts are calculated in statements. In trace view, also called Capture Trace, users can click into a highlighted item and view more details. Tracing calculations in Spiff helps you debug calculations, test new calculations, provide transparency, or conduct an audit. Admins can turn off trace for some items in Designer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Capture Trace in a Rule Metric

To trace the details of a rule metric in a statement, click the metric card. To trace further, click any item in green. For example, view details of the ClosedByRepInQuarter data filter in a metric.

![Trace view of a data filter in a rule metric](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_trace_rule_metric.png)

## Capture Trace in Line-by-Line Rule Calculations

A rule can sum a total commission amount from individual deals that qualify. For example, the New Business and Expansion rule’s payout is the sum of commissions for individual deals that qualify for that rule. To view the trace for an individual deal that contributes to the total amount, click a record in the Obligations list.

![Trace an individual obligation for a line-by-line rule.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_trace_line_by_line.png)

## Capture Trace in Lump-Sum Rule Calculations

A rule can specify a lump sum that’s paid for a single qualifying event. For example, a rep earns a quarterly bonus for fulfilling a quota. To view the trace for the payout, click the rule’s total payout amount.

![Trace a lump-sum rule payout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_trace_lump_sum.png)

## When to Turn Off Capture Trace

Turn off trace in these scenarios.

- When a rule exposes information that a rep isn’t supposed to access, such as a lookup table or range table that contains rates, quotas, or other information for plans that a user doesn’t belong to, turn off trace for the calculation.
- When Spiff takes too long to calculate a statement and shows errors, turn off trace for calculations that aren’t visible to reps.
- When a complex calculation is using a significant amount of memory, turn off trace for lower-level calculations that aren’t visible to users. For example, turn off trace for accumulated variables, which are often used in marginal payout scenarios where Salesforce Spiff sums a specific value or field over a defined set of records. Or, turn off trace for year-to-date or quarter-to-date calculations that involve a significant number of records. You can show the output of these calculations on a statement, but you prevent reps from the complicated internal calculations.

## Impact of Turning Off Capture Trace

When you turn off Capture Trace for a field, the field isn’t available in these locations.

- The Obligations view of a statement
- Statement exports
- Spiff reports
- Spiff report exports
- Expense reports

If the field where Capture Trace is turned off references other fields, the referenced fields aren’t available in these locations, either.

If other fields reference the field where Capture Trace is turned off, the other fields remain available in these locations. Only the field where Capture Trace is turned off isn’t available.

## When Capture Trace Isn’t Available

In some cases, calculations are interrupted and trace isn’t available.

- When you overwrite a calculation in a statement, the original calculation is replaced by the amount that you manually entered and is no longer available for trace.
- When a line-by-line rule has no results for the current statement period, no records are included in the statement and no trace is available. For a workaround, contact Salesforce Customer Support.
- When you add a metric or field calculation to a statement that’s frozen, the calculations aren’t included in the statement’s trace.
- When you use `if()` functions, trace is available only for the return value. Other possible results aren’t traced. To work around this limitation, structure an `if()` function to return `1` or `0` and then multiply that result by the variable to calculate. With this approach, the `if()` function’s result is always traceable and shown in metric cards or statement fields.

#### See Also

- [Differences Between Line-By-Line and Lump-Sum Rules](https://help.salesforce.com/s/articleView?id=sales.spiff_rules_differences.htm&release=264.0.0&type=5 "In Salesforce Spiff Designer, you can build line-by-line rules or lump-sum rules. The rule type affects functionality on the commission statement and reporting options.")
- [Line-By-Line Rule Examples](https://help.salesforce.com/s/articleView?id=sales.spiff_rules_line_by_line.htm&release=264.0.0&type=5 "Payout rules let you create calculations that determine how your reps earn a commission. Line-by-line rules calculate a commission amount by applying a calculation to each item in a data filter such as a deal or an opportunity. Calculation output from each item is summed to get the total for the rule.")
- [if](https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_if.htm&release=264.0.0&type=5 "Tests for a condition in Salesforce Spiff and returns different values depending on the outcome.")