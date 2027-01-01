---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d7884498119d3315522f380ee3676aae0d447ce1c04aa5981fdead2526e773c
title: Lookup Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_lookup_table_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_lookup_table_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b3c53555c4ec24cf4a53edffec2989944c897449e7c05c105bc63884a3c3c82
description: A lookup table step element matches your input values with the input rows in a decision matrix or a decision table. The table then returns the matching row’s output to the expression set version that the table is used in.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Lookup Table

A lookup table step element matches your input values with the input rows in a decision matrix or a decision table. The table then returns the matching row’s output to the expression set version that the table is used in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

A lookup table element can look up a decision matrix or a decision table. Only active decision tables and active decision matrices with at least one active version can be selected for lookup. If you select a decision matrix that has multiple active versions, the active version with the highest rank is considered.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example A rule designer wants to create an expression set that calculates the discounted base fare for public transport based on certain criteria.

The discount eligibility criteria are defined in a decision matrix. The matrix’s input columns capture the age range and family income level, and the output column captures the discount eligibility based on the age and family income.

Based on the outcome of the decision matrix lookup, the designer further calculates the discounted base fare for eligible citizens.

Here’s how the rule designer uses the lookup table element and the conditional group element in the expression set version.

![Lookup table element and conditional group element example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/example_lookup_step.png)

Here, the expression set version looks up the decision matrix, and updates the value of the Eligible\_For\_Discount variable as true or false based on the input values. The conditional group uses the Eligible\_For\_Discount variable to define the condition that determines whether a discounted base fare is to be calculated. The calculation step calculates the discount if the value of the Eligible\_For\_Discount variable is true.

- **[Variable Mapping in Lookup Tables](https://help.salesforce.com/s/articleView?id=ind.bre_resource_mapping_in_lookup_tables.htm&release=264.0.0&type=5)**  
    When you add a lookup table element step in an expression set version, the input and output variables in the table are imported into the version. You can then map the table’s variables to the resources from the expression set version. When you map the lookup table’s resources to the resources from the expression set version that the table is used in, a clear alignment between the two types of resources is established. This alignment simplifies the process of building an expression set. For example, you can map the output variable of a step that precedes a lookup table step to the input variable in the lookup table. With this mapping, the output of the previous step is automatically passed to the subsequent lookup table as the input.
- **[Lookup of Multiple Input Values](https://help.salesforce.com/s/articleView?id=ind.bre_multi_input_lookup.htm&release=264.0.0&type=5)**  
    When you add a lookup table to an expression set version that is associated with a context definition, you can map the table’s input variables to list variables from the definition. With this mapping, you can look up multiple values in the list variable at the same time and get their corresponding output values.
- **[Process Multiple Decision Table Outputs Without a Context Definition](https://help.salesforce.com/s/articleView?id=ind.bre_process_multiple_dt_outputs_without_context.htm&release=264.0.0&type=5)**  
    Use a decision table that returns multiple outputs for a single set of input values in any expression set, even if the expression set isn't associated with a context definition. When you turn on Process Multiple Decision Table Outputs while mapping a Lookup Table step's variables, Expression Set Builder automatically creates and maps the local list variables you need to use every matching result in later calculation or logic steps.