---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0076dcec6e985cf0d5f338f394e7d95cead205e568fd2d7a64592178b4a54ab
title: Considerations for Creating and Managing Reports in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_report_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_report_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d198a98948584107a489d2ff9a6176035b08d8c0f3817b0a066a1740f4bd6237
description: Reports in Salesforce Spiff can have gaps and performance issues due to frozen statements, the amount of data you're working with, and the rules you're using.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Creating and Managing Reports in Salesforce Spiff

Reports in Salesforce Spiff can have gaps and performance issues due to frozen statements, the amount of data you're working with, and the rules you're using.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Data from Frozen Statements

Reports can reference metrics and fields from ‌a statement only if calculations occurred before the statement was frozen.

Maybe you want to add a calculation like YTD Sales and create a report that includes that data, including data for past frozen statements. But because that calculation was added after the statement was calculated, the calculation isn’t included in the statement's trace. That data isn't available for reports.

To add new fields in reports for frozen statements, consider creating a hidden plan that duplicates another plan. This action creates parallel statements that are unfrozen and available for recalculation.

## Capture Trace

When you turn off Capture Trace for a calculated field, the field isn't available in Spiff reports, including report exports.

If the field where Capture Trace is turned off references other fields, the referenced fields aren’t available in these locations, either.

If other fields reference the field where Capture Trace is turned off, the other fields remain available in these locations. Only the field where Capture Trace is turned off isn’t available.

## Previewing Data

Custom reports are packed with data, which can slow down interactions with the report. To improve performance, turn on **Preview Data** in the top-right corner. Then, click **Run & Save**.

When preview mode is on, a banner informs you that only the first 1,000 rows are shown, but all rows are included in exports.

## Empty Fields in Obligation Reports

After you click Run & Save in an obligation report, some columns can show blank values, even when the data indicator shows that the field is healthy.

The most likely cause is that the calculation is used in only one rule, not in other rules in the report. When you’re scrolling through the report, only obligations for that rule have the commission rate field populated. Obligations for another rule are blank because that rule doesn’t use the calculation. A field must be used in the rule calculation to appear for the obligations from that rule. This behavior is true for all of the calculations or connector fields you want to show in a report or a rep statement.

## Supported Data Types

You can add only Currency, Date, Number, or Percent fields to a report. If a field you want to add is visible in a statement but not available when you create a report, check the field's data type in Designer.

## Metric Card Report Calculations

If you're creating a report for the metrics cards in a statement, choose Average instead of Sum. These values are usually already combined over many records. The Sum option is best for calculations shown as columns on the statement. These calculations are called calculated fields, and they usually haven’t been aggregated.

## Sarbanes-Oxley (SOX) Act Compliance

Spiff reports, including expense reports and the Leader dashboard, comply with SOX requirements for transparency in financial reporting. For full compliance, turn on **Preview Data** and then turn on **View Totals in Footer** in the top-right corner (1). This option shows the total number of rows in the report and the total value of the Commission Amount column (2).

![Spiff custom report, showing the View Totals in Footer option in the toolbar and the total rows and total amount in the footer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_report_sox.png)

## Export Availability During Active Processing

UI and API export requests aren't available while Spiff is calculating statements or preparing report data for export. Large report exports and scheduled or bulk statement calculations compete for the same processing capacity, so a request that you make during a calculation run or right after a large data sync is more likely to be temporarily blocked. Check the Reporting Export Status Indicator at the top of the Reporting tab to see whether the system is Ready or Busy before you start a large export, and hover over the info icon to verify when the status last refreshed. The indicator doesn't update automatically, so refresh your browser page to get the latest status.

If you export reports programmatically, call GET /api/v1/reports/export/readiness before a scheduled or bulk export to confirm the system is ready, and build retry logic into your integration to handle temporary export blocks. The API doesn't send a notification when processing completes, so checking readiness before you start is more reliable than retrying blind.