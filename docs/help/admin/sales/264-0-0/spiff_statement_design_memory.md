---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60e4b87acd7992f7fa530ac84cfa429dfc5a29e56eb13f8bf12af3b86e115172
title: Best Practices for Managing Memory in Salesforce Spiff Statements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statement_design_memory.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statement_design_memory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8800f817dc89edbc094ce52d193b71c2d526720ece2d30141e954142ea7567ba
description: Calculation delays occur when the Salesforce Spiff takes too long to process a requested action. Statement processing can time out with errors, which are often related to large data filters, complex plan design, and inefficient rule structures.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Best Practices for Managing Memory in Salesforce Spiff Statements

Calculation delays occur when the Salesforce Spiff takes too long to process a requested action. Statement processing can time out with errors, which are often related to large data filters, complex plan design, and inefficient rule structures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

The statement size limit is 35 MB, or about 5,000 obligations. The maximum number of obligations varies depending on the number of rows and columns in the obligations.

To help reduce memory usage, consider these options when creating commission plans.

## Rules

Optimize rule structures. Look for opportunities to simplify your compensation plan rules. Avoid unnecessary calculations or unnecessary dependencies that are contributing to processing times.

To resolve statement timeouts, first create another plan. Then, move payout rules with a large number of rows and columns of data from one statement to the new plan. This approach shares the data loading burden across multiple statements.

## Filters

Enhance data filter efficiency through strategic reordering. Prioritize the most important and simple filters first. Save complex operations such as the contain function, double filters, and relationships for the end of the data filter.

## Calculations

Identify calculations that can be encapsulated to improve efficiency.

## Connectors

Get rid of unused connector fields from the logic or statement.

Identify deal-level calculations that you can convert to summary calculations.

## Overwrites

Check for plan overwrites. Overwrites can cause unexpected delays when they interfere with downstream rules. Use overwrites sparingly, and make sure that overwrites aren't causing longer processing times.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note Spiff doesn't support overwriting data in statements that exceed 35 MB.

## Tracing

Turn off tracing for accumulated variables, relationships, double filters, and other QTD or YTD calculations as they generate a large amount of trace data. Turn off tracing for any unnecessary calculations for front-end statements or reporting purposes.

Trace-related issues can occur when a summary calculation appears in multiple locations within a formula and the calculation is visible for the statement card. To mitigate these issues, consider creating an untraced field, which references the original traced field.

```
StatementCalculatedField_Untraced references StatementCalculatedField
```

Usually, you use the untraced field and reserve the traced field for a single location. This approach ensures the statement's display while minimizing trace overhead for other uses of the field.