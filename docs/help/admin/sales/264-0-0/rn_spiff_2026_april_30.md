---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51717b564a7f201d17a7c5426818a0faf794f238bce8e4095f756b78ffeee3df
title: Salesforce Spiff Release Notes for April 30, 2026
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/rn_spiff_2026_april_30.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.rn_spiff_2026_april_30.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8439a45a8c4a8eaa3fd5cf95621129012af91b530b10c942813134eaff1db99
description: Accelerate your reporting workflow by streamlining Custom Report filter options and gain deeper visibility into data exports with new summary metadata in the Spiff Reporting API.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Salesforce Spiff Release Notes for April 30, 2026

Accelerate your reporting workflow by streamlining Custom Report filter options and gain deeper visibility into data exports with new summary metadata in the Spiff Reporting API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Enhanced Filter Performance for Custom Reports

The Custom Report filter options resolver excludes soft-deleted users from the list of available filter options. This update returns only active users when fetching user options for custom report filters, preventing soft-deleted users from appearing as valid filter targets.

**Where:** This change applies to Spiff Custom Reports.

**Why:** Previously, Custom Reports loaded all users, including those who were inactive or soft-deleted, creating a significant load on the server and resulting in excessively long load times for some users. To improve performance, the filter selection list now excludes soft-deleted or inactive users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note If your organization requires visibility into soft-deleted users for reporting purposes, your admin can request to have this change reversed for your specific company.

## Validate Exported Report Data from the Spiff Reporting API

Get summary metadata for an exported custom report directly from the Salesforce Spiff Reporting API. After an export completes, your integration can read how many data lines were included in the export and the amount total by currency from the API.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note Summary metadata is available for all new reports created starting May, 2026. These details aren’t available for older reports.

**Where:** This change applies to Salesforce Spiff.

**Why:** Previously, to confirm the size and financial shape of an export, teams had to download and parse the exported files or duplicate logic that Spiff already applies when aggregating multi-currency report data.

This process made validation and reconciliation slower and harder to automate, especially when exports split into multiple files. With the summary metadata, it becomes easier to reconcile what Spiff delivered against downstream systems and to catch incomplete or unexpected exports early.

**How:** After you start an export with requestExport and the job completes successfully, you can call getExportSummary to read the total line count for the export and amount total grouped by currency (by using each currency’s ISO code).

SEE ALSO

- [_Salesforce Spiff Developer Guide_: Limits for Salesforce Spiff Reporting API](https://developer.salesforce.com/docs/sales/spiff/guide/reporting-api-limits.html)
- [_Salesforce Spiff Developer Guide_: getExportSummary](https://developer.salesforce.com/docs/sales/spiff/references/spiff-reporting-api-reference?meta=getExportSummary)