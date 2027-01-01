---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6a7d9702862bec59fa5d19610c91b2d82438babd79fffbb7e8f97e8ae7abcbe
title: Tips for Working with Numbers in Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/tips_for_using_number_formula_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.tips_for_using_number_formula_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba1b711b0521d310b16e5e95fb6f7db8721d5b912c2f5c785ec6fe5de30c1eef
description: Get tips for using number fields in your formulas. Learn how to work with percent fields using decimal values and how to reference auto-number fields as text. Plus, find guidance on mixing numbers with percentages and currencies, and understanding output limits and rounding behavior.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Tips for Working with Numbers in Formulas

Get tips for using number fields in your formulas. Learn how to work with percent fields using decimal values and how to reference auto-number fields as text. Plus, find guidance on mixing numbers with percentages and currencies, and understanding output limits and rounding behavior.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

- Use the decimal version of a percent when working with percent fields in formulas. For example, `IF(Probability =1...)` for 100% probability or `IF(Probability =0.9...)` for 90% probability.
- Reference auto-number fields as text fields in formulas.
- The output of your formula must be less than 19 digits.
- Formulas can contain a mix of numbers, percents, and currencies as in this example: `AnnualRevenue / NumberOfEmployees`.
- Salesforce uses the round half up tie-breaking rule for numbers in formula fields. For example, 12.345 becomes 12.35 and −12.345 becomes −12.35.

#### See Also

- [Tips for Building Formulas](https://help.salesforce.com/s/articleView?id=platform.tips_on_building_formulas.htm&release=264.0.0&type=5 "Extend your Salesforce data with powerful formula logic. Access a collection of tips for using specific data types in your formulas, including dates, numbers, text, picklists, and record types.")