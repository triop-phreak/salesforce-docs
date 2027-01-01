---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 415c6aeda011e0d91fe759a5357ca7d625f03b505d423c641be2f9308f867bd1
title: Statements in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statements.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f63f84dc321ff0002d59956142872f2af2eb753cd2d4794dd298802bdf10170
description: Sales reps track their individual commissions from a certain time period on statements, which shows details about metrics and payout rules used for calculating commissions. Admins can also view, analyze, and manage statements.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Statements in Salesforce Spiff

Sales reps track their individual commissions from a certain time period on statements, which shows details about metrics and payout rules used for calculating commissions. Admins can also view, analyze, and manage statements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

- **[Rep View of a Statement in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_rep.htm&release=264.0.0&type=5)**  
    Statements are specific to plans, and every rep on the plan sees the same information layout in their statements. If a rep has multiple plan assignments, they select a plan before they can view the statement for that plan.
- **[Admin View of a Rep Statement in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_admin.htm&release=264.0.0&type=5)**  
    The admin's view of a rep's statement is very similar to what the rep sees. However, the admin's view includes functionalities not available to the rep.
- **[Creating and Deleting Statements in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_create_delete.htm&release=264.0.0&type=5)**  
    You don't manually create or delete statements in Salesforce Spiff. Instead, a nightly automated job creates and deletes statements based on changes in plan assignments, statement periods, user mappings, user records, and team automation.
- **[Commissions Summary Page in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_commissions_summary.htm&release=264.0.0&type=5)**  
    The Commissions Summary page is the landing page for admins upon login. The page shows an overview of all commission statements for the period and provides tools for reviewing, recalculating, syncing, and analyzing commission statements.
- **[Freezing and Unfreezing Statements](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_freeze.htm&release=264.0.0&type=5)**  
    Freezing statements locks the commission statements and prevents future recalculations from affecting the shown amount or fields. You can freeze individual statements, bulk-freeze multiple statements, and set up automatic statement freezing.
- **[Recalculating Commission Statements](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_recalculate.htm&release=264.0.0&type=5)**  
    After a data import or change in plans or commission logic, you can manually recalculate individual or all unfrozen statements to get accurate commission amounts.
- **[Considerations for Statement Period Management](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_period.htm&release=264.0.0&type=5)**  
    Create, rename, and delete statement periods, and manage automatic freeze and generation of statement periods.
- **[Accounting for Inter-Period Plan Changes for Reps](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_period_changes.htm&release=264.0.0&type=5)**  
    Make sure that reps who transition from one plan to another within a statement period are paid for the plan they were assigned to when the deal closed.
- **[Make Manual Adjustments and Manual Draws in Statements](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_manual_adjustments.htm&release=264.0.0&type=5)**  
    Make manual adjustments or add draws to any rep statement. Both manual adjustments and draws don’t tie back to any specific opportunity and they don’t count towards quota attainment, and multiple adjustments/draws will display a single sum in reports. Manual adjustments and manual draws are best used for one-time, top-level adjustments to a commission statement total.
- **[Managing Commission Statement Approvals](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_approvals.htm&release=264.0.0&type=5)**  
    Some states and municipalities require companies to have a rep approval process for commissionable wages. Some larger companies want to add security in addition to compliance by defining the approval route to prevent system abuse, institute controls, and reduce risk. In Salesforce Spiff, request statement approvals manually or set up an automatic process for end-of-period statement approvals.
- **[Default Top-Level Metrics in a Rep's Statement](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_metrics.htm&release=264.0.0&type=5)**  
    At the top of a rep's statement in Salesforce Spiff, the Total Commissions, Commission Trend, and Commission Breakdown metrics are available by default.
- **[Adjust Payout Rule Display in a Rep’s Statement](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_payout_rules.htm&release=264.0.0&type=5)**  
    To make sure that reps stay focused on the most important data, you as an admin can change the display of the Payout Rules section of the rep’s statement. Adjust the displayed metrics, the order in which metrics appear, and the columns in the Obligations table.
- **[Overwriting Rep Statements](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_overwrite.htm&release=264.0.0&type=5)**  
    Change the value of a CRM field in Salesforce Spiff. An admin can overwrite a calculation or data contained in a rep’s statement. An admin can change the information from the statement itself or from the Data Sources page.
- **[Exclude Specific Deals from a Statement](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_exclude.htm&release=264.0.0&type=5)**  
    In some cases, you want to exclude specific deals from a rep's statement. You can use plan assignments to designate the excluded opportunities.
- **[Solve Data Drift Issues in a Rep's Statement with Historical Data](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_data_drift.htm&release=264.0.0&type=5)**  
    Data that changes over time causes data drift. For example, an opportunity that changed ownership as it moves through different stages can show up in a rep's data filter in Q1 but not in Q2. Salesforce Spiff administrators sometimes need to know the commission value from a previous period, such as how much a rep earned on new deals three months ago. Because of data drift, that value can be different now than it was when the commission statement was first calculated. To overcome this issue and look up past commission statement and payout rule values, use the `amounts_from` function.
- **[Capture Trace View in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_trace.htm&release=264.0.0&type=5)**  
    Admins and reps in Salesforce Spiff can visualize how metrics, rule totals, and deal amounts are calculated in statements. In trace view, also called Capture Trace, users can click into a highlighted item and view more details. Tracing calculations in Spiff helps you debug calculations, test new calculations, provide transparency, or conduct an audit. Admins can turn off trace for some items in Designer.
- **[Ticket Management for Statements in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_ticket.htm&release=264.0.0&type=5)**  
    Resolve reps' statement and obligation issues with a built-in ticket management system in Salesforce Spiff. You can also integrate an external ticket management system.
- **[Customizing Statements in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_statement_design.htm&release=264.0.0&type=5)**  
    Admins can customize the information shown in rep statements in Salesforce Spiff. Modify the metrics that are included in statements, change display names, freeze columns and adjust column widths on payout rule tables, and add some fun to the experience with emojis. Every rep on the same plan has the same statement layout, so editing a statement for a rep applies changes to everyone on the plan.