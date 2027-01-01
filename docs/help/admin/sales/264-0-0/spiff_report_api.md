---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acb8b65772bce8a0b1e3bece7a87e268240e93bf53b44d3fa4bcd98fcfb2ef68
title: API Reports and Salesforce Spiff Reporting API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_report_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_report_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd212244fb4b4c4f9b69e8409b0e35c3cfadb1247245f74da8c4c5c038d1a511
description: Integrate Salesforce Spiff commission data with other systems, such as automated payroll or analytics tools. Create a custom report that's accessible by Salesforce Spiff Reporting API endpoints, which you can use to export and download the report for use with other systems. To get started, set up the report in Spiff, generate a Client ID and Client Secret for API access, and generate an OAuth 2.0 bearer token with those credentials.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# API Reports and Salesforce Spiff Reporting API

Integrate Salesforce Spiff commission data with other systems, such as automated payroll or analytics tools. Create a custom report that's accessible by Salesforce Spiff Reporting API endpoints, which you can use to export and download the report for use with other systems. To get started, set up the report in Spiff, generate a Client ID and Client Secret for API access, and generate an OAuth 2.0 bearer token with those credentials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note API export requests aren't available while Spiff is calculating statements or preparing report data for export. To check availability programmatically, call GET /api/v1/reports/export/readiness. The Reporting Export Status Indicator on the Reporting tab shows the same status for users working in the UI.

See [Get Started with Salesforce Spiff Reporting API](https://developer.salesforce.com/docs/sales/spiff/guide/reporting-api-get-started.html) in the Salesforce Spiff Developer Guide.