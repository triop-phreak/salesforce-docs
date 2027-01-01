---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 825d0de4cf134163dc8517a90c35840710f3d9f7d3d306f59ab1c59da8a96036
title: Freezing and Unfreezing Statements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statements_freeze.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statements_freeze.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b24b7fcca01db5fd38db6fd7e38d89752913ef7ed8b96c1a00febb96312be177
description: Freezing statements locks the commission statements and prevents future recalculations from affecting the shown amount or fields. You can freeze individual statements, bulk-freeze multiple statements, and set up automatic statement freezing.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Freezing and Unfreezing Statements

Freezing statements locks the commission statements and prevents future recalculations from affecting the shown amount or fields. You can freeze individual statements, bulk-freeze multiple statements, and set up automatic statement freezing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

Think of freezing as closing the books for the period. The commission amounts remain the same even after making changes to calculations in Designer or connected Data Sources.

To freeze individual statements, navigate to a statement and click **Freeze**.

![Freeze a rep's specific statement.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_statements_freeze_individual.png)

## Bulk Freezing

Clicking **Freeze** on the Commissions page for a period freezes all users' statements for that statement period. Filter commission statements by team, plan, or both. After you filter, you can freeze the data for a specific team or plan.

If some statements in the period are frozen but other statements aren’t frozen, the bulk freeze button is gray and still allows bulk freezing all remaining unfrozen statements on the page.

## Automatic Freezing

Automatically freezing statements at the end of a period can ensure that only current period statements are recalculated during any resyncs. Automatic freezing is an important setting that we recommend implementing. You can set up the automatic statement freeze in Admin Settings under Statement Period Management. Frozen statements can be manually unfrozen on the Commissions page if changes must be made.

Turn on the toggle and set up the number of days after the end of the period ‌automatic freeze starts.

![Set up automatic freezing.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_statements_freeze_automatic.png)

## Considerations for Freezing Statements

- Deleting plan assignments deletes all historical statements for that rep and plan.
- Changes to the design of your statements apply to frozen statements.
- A renamed plan is reflected on frozen statements.
- When effective dates for a plan change, frozen statements persist even if effective dates for a plan change exclude the statement period. Unfrozen statements are deleted if they fall outside the new effective dates.
- If new plan assignments are added after you freeze the statements in a period, unfrozen statements are generated for reps with new plan assignments. The bulk freeze button again turns gray and allows you to freeze all statements in the period. Clicking the button simply freezes all statements currently generated in the period or filtered on the page.
- If you use Approvals and unfreeze the frozen statements in a given period, all Approvals are lost and can’t be recovered. In addition, any record of who was or wasn't approved can't be recovered.
- You can choose the time cadence for automatic statement freezing, but the maximum duration allowed is 12 months. Statements automatically freeze after the set period unless a shorter timeframe is set. Each night, around 3:00 AM Mountain Time (GMT-7), all non-frozen statements with a statement\_period\_end\_date before the date set here are frozen. For example, suppose the period ends on January 31 and you set automatic freezing for zero days after the period. Any unfrozen statements for that period are automatically frozen on February 1 at 3:00 AM Mountain Time (GMT-7). To make changes, you can manually unfreeze statements to edit prior period. Any manually unfrozen statements past the date set in your company settings are re-frozen each night to improve performance and prevent data drift.