---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee0ed3904db534a572def149baec4eacd9b1e5c361b90799c3c042158af39b0a
title: Commissions Summary Page in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_commissions_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_commissions_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 501be392202842a2cfcbdc189457e28056adb44a8590fe9d813d86b121c41c98
description: The Commissions Summary page is the landing page for admins upon login. The page shows an overview of all commission statements for the period and provides tools for reviewing, recalculating, syncing, and analyzing commission statements.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Commissions Summary Page in Salesforce Spiff

The Commissions Summary page is the landing page for admins upon login. The page shows an overview of all commission statements for the period and provides tools for reviewing, recalculating, syncing, and analyzing commission statements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

The Commissions page provides an overview of all commission statements for the period.

![Information and tasks in the Commissions Summary page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_statements_view_statement.png)

By default, the current commission period is shown. Use the Commission Period Selector (1) to choose the statement period. The periods for your instance can be weekly, biweekly, monthly, quarterly, or other custom cadences. The cadence was determined during your Salesforce Spiff implementation. Use the arrows to make incremental changes from period to period, or click the dropdown to navigate to periods much farther back in time easily.

Filter commission statements by team, plan, or both (2). Spiff hides archived plans by default. After you filter by team or plan, you can use the freeze button to freeze the data only for the selected team or plan.

Use the cards on this page (3) for a quick summary of the total commission amount across all reps for this period. You can filter by team or plan for a more specific plan/team total. Or, view a summary of errored or frozen statements.

You can have one or more reps whose statements are calculated in their preferred currency, but the Total Commissions metric (4) is calculated in the Corporate Currency. All commissions are converted to the corporate currency using the conversion rate effective at the end of the period. The commission amounts are then summed to arrive at the total amount displayed.

The Integration Health card (6) provides the date and time of the last successful sync. If an error has occurred, the status updates from Healthy to Sync Error and instruct you to either authenticate again or reach out to support.

On the Statement Overview card, click the number under Need Attention (5) to see a table of all statement errors for the period.

![Errored Statements view on the Statement Overview card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_statements_error.png)

The Errored Statements table provides a more detailed look at users with errored statements. The table includes the error message, a link to the relevant location to fix the issue, and more. You can export this table.

The Commissions table provides a commission summary for each of the reps that have a calculated statement in the period. To sort the Commissions table, click the arrow next to a field name and select ascending or descending order. To remove or change the sort order, click again.

To find a particular rep, use the search (7).

To freeze or unfreeze all user statements from the selected statement period, click **Freeze** (8). Filter by a plan or team and freeze or unfreeze an individual plan or team. For details, see [Freezing and Unfreezing Statements](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_freeze.htm&release=264.0.0&type=5 "Freezing statements locks the commission statements and prevents future recalculations from affecting the shown amount or fields. You can freeze individual statements, bulk-freeze multiple statements, and set up automatic statement freezing.").

The Commissions table shows finance status by indicating whether the statement is frozen or unfrozen. The table also shows adjustments and highlights statement errors in red text (9). Check for errors at the end of the period because statement errors don't appear in the exported statement.

To export a summary of all statements for the period in a Microsoft Excel worksheet, click the export button (10). The export includes commission amounts earned by each rep during the period and shows the commission amounts earned at the payout rule level.

![An exported statement](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_statements_export.png)

You can recalculate individual statements or recalculate all statements at once. To recalculate all unfrozen statements for all users for all periods, click the Global Sync icon (11) and select **Global Recalculate**. To resync any new data from a connector simultaneously, select **Sync Connectors & Recalculation**.