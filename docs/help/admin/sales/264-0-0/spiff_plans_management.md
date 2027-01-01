---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c525c32bd772db25d9d95480f196daed0842e77773381088dc85129912836f39
title: Plan Management in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_plans_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_plans_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a3b1e04e996dad91aa78b924aba34cd25312114d867c992296beab678aa51fe
description: Align the interests of sales reps with the goals of the organization using commission plans. Plans are vital components of a company’s compensation strategy that outline the structure, parameters, and criteria for calculating commissions based on sales performance.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Plan Management in Salesforce Spiff

Align the interests of sales reps with the goals of the organization using commission plans. Plans are vital components of a company’s compensation strategy that outline the structure, parameters, and criteria for calculating commissions based on sales performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

The Plans tab in Designer provides a comprehensive overview of all created entities, including plans, worksheets, datasheets, tables, and folders. Access plans from a centralized location to manage essential system elements with the flexibility to structure and organize your plans according to your preferences. For example, you can create folders for specific components within a plan and place all relevant elements in their respective component folders.

The left panel provides the functionality to create top-level folders and elements, enabling you to manage elements that aren’t directly associated with a specific plan. This feature allows you to create folders for various purposes, such as organize plans, manage rules, or store commonly used calculations within a worksheet or datasheet. Additionally, you can create and maintain quota tables, lookup tables, and range tables that are used across multiple plans, ensuring consistency and efficiency in your commission management. This level of flexibility lets you establish a structured and customized environment that suits your specific needs and streamlines your workflow.

![Plans tab in Designer, showing plans and details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_plans_tab_designer.png)

When working in worksheets, datasheets, lookup tables, and range tables, you have access to a comprehensive panel on the right side of the interface. This panel consists of three to four tabs, each offering a wealth of valuable information related to the rule or calculation you’re working on. The options in the right panel vary depending on the specific element you’re working with.

Building a commission plan typically includes these activities.

- Syncing in data and connecting the fields needed for data filters, calculations, rules, and reports.
- Creating the plan and assigning users.
- Creating any data filters that filter all the records in an object including records you pay commission on for a particular rule or plan component.
- Creating any worksheets, datasheets, quota tables, range tables, or lookup tables to use for the calculations in your payout rules.
- Creating a payout rule that calculates commission line-by-line or as a lump sum.
- Calculating statements for the reps assigned to the plan.
- Customizing the statement design by personalizing the fields and metrics that are visible on the statement for that rule.

## Create Data Points in Custom Plan Fields

With custom plan fields, you can create a unique data point for each plan. Use a formula that references the custom plan field across multiple plans.

- Use custom plan fields only for values that never change.
- Use plan assignment custom fields so each rep has a unique value attached to their plan assignment that can use effective dates.
- Use range and lookup tables for custom values between plans.

- **[Plan Assignment External IDs in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_plans_external_ids.htm&release=264.0.0&type=5)**  
    In Salesforce Spiff, the external ID field on a plan assignment supports bulk uploading and updating of plan assignments with Mass Data Management.
- **[Create a Plan in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_plans_create.htm&release=264.0.0&type=5)**  
    Motivate and reward sales reps for their achievements and contributions when you create commission plans.
- **[Assign Users to a Plan in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_plans_assign_users.htm&release=264.0.0&type=5)**  
    Help drive sales performance and business growth when you identify which sales reps and managers are covered under the commission plan.
- **[Handle Plan Changes Through Effective Dates for Users](https://help.salesforce.com/s/articleView?id=sales.spiff_plans_changes.htm&release=264.0.0&type=5)**  
    Control when users start and stop getting statements for a plan by adding effective dates. Statements are generated indefinitely if no effective dates are added. Keep up with plan changes by updating Effective Until dates when needed. Remove a user from a plan by adding an Effective Until date.
- **[Remove Users from a Plan in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_plans_remove_users.htm&release=264.0.0&type=5)**  
    In general, we strongly advise that you never remove a user from a plan. Especially if the user has at one point had a statement calculated for them. Often users remove reps from a plan thinking that if the statement is frozen, it’s preserved. Removing a user from a plan results in losing historical commission statements, even if they’ve been frozen. Rather than removing a rep from a plan, it’s suggested you instead use an Effective Until date to stop the generation of commission statements beyond the specified date
- **[Archive a Plan in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_plans_archive.htm&release=264.0.0&type=5)**  
    Keep the Plans page and Designer up to date and clutter-free when you archive past plans. Commission plans are often rebuilt at least one time a year, causing old versions of plans to pile up. Archiving plans hides them from view, but they’re still easily accessible.
- **[Hidden Plans in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_plans_hidden.htm&release=264.0.0&type=5)**  
    In Salesforce Spiff, create plans that are visible only to certain users so that you can generate reports, experiment with new rules, perform mid-year changes, or prepare plans in advance.
- **[Options for Dynamic Data in Salesforce Spiff Plans](https://help.salesforce.com/s/articleView?id=sales.spiff_plans_dynamic.htm&release=264.0.0&type=5)**  
    In Salesforce Spiff, manage plans more efficiently by making some fields dynamic instead of static. To help you choose the best options, review pros and cons.
- **[Assign Territories to Reps with Plan Assignments](https://help.salesforce.com/s/articleView?id=sales.spiff_plans_territories.htm&release=264.0.0&type=5)**  
    If your sales reps are responsible for specific regions or territories, manage those responsibilities as part of plan assignments in Salesforce Spiff. Create a custom field that you reference in region data filter.