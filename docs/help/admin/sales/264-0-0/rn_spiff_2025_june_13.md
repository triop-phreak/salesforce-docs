---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: feb80d77f76daee89318f03a33563a53cb165066b53f9e0b611b71b7484669f2
title: Salesforce Spiff Release Notes for June 13, 2025
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/rn_spiff_2025_june_13.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.rn_spiff_2025_june_13.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 104b42f3edacc07e4d2f15ac971ce3838d18eb12f42b194af487b20d361b256a
description: Scale your company’s incentive compensation management system to include more integrated data sources, with more tools for optimizing your connected data and exporting reports more efficiently. Add users to Spiff more easily, build reports that fully comply with financial reporting requirements, and gain more insight into all the activity in your Spiff environment.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Salesforce Spiff Release Notes for June 13, 2025

Scale your company’s incentive compensation management system to include more integrated data sources, with more tools for optimizing your connected data and exporting reports more efficiently. Add users to Spiff more easily, build reports that fully comply with financial reporting requirements, and gain more insight into all the activity in your Spiff environment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note These enhancements are available only in Spiff environments that use Hyperforce.

## Include More Salesforce Data in Your Commission Calculations

Build a more comprehensive commission calculation solution for your business and integrate critical Salesforce records from more sources into Spiff. You can now connect up to five Salesforce orgs to your Spiff environment, including both sandbox and production orgs. Easily configure synced data for each org with a simplified experience for selecting, renaming, and mapping data.

**How:** Set up multiple Salesforce connectors.

![The Connectors page From the Admin menu, showing the option to set up additional Salesforce connectors](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_connectors_salesforce.png)

See [Add a Salesforce Connector](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_add.htm&release=264.0.0&type=5 "To sync data from Salesforce with Salesforce Spiff, add a connector. You can set up connectors for up to five Salesforce orgs.").

## Reuse and Maintain a Salesforce Connector More Easily

Breathe easy and avoid the hassle of submitting a Salesforce Customer Support case when you accidentally connect to the wrong environment for a Salesforce connector in Spiff. After you set up a Salesforce connector, easily swap the connected org between a production and sandbox environment, or rename the connector, with just a couple of clicks.

**How:** On the Connectors page, click the three dots on a Salesforce connector card and select **Sign in To New Org**.

![A Salesforce connector, showing the option to sign in to a new org](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_connector_new_org.png)

See [Updating a Salesforce Connector in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_salesforce_maintain.htm&release=264.0.0&type=5 "After you connect a Salesforce environment to Salesforce spiff, you can swap the connected environment for a different one, such as switching between production or sandbox. Or if you're a new Spiff admin who inherited a Salesforce connector that a different admin previously authenticated, reauthenticate the connector with the same credentials.").

## Filter Synced Salesforce Data More Efficiently

Enjoy improved performance, comply with data sharing requirements, and reduce the amount of noise when you work with synced Salesforce data in Spiff. After you set up a Salesforce connector and sync data in Spiff, add a filter with a SOQL `WHERE` clause. For example, filter synced users, accounts, or opportunities to narrow and simplify the data that you work with in Spiff. Previously, this functionality was available only by submitting a Salesforce Customer Support request.

**How:** On the Synced Objects & Fields page, select an object that you mapped for a Salesforce connector. From the three dots menu, select **Filter With Where Clause**.

![A synced Salesforce object, showing the Filter With Where Clause option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_connector_where.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)

Important Spiff performs safety validation of your `WHERE` clause, but doesn’t validate that the clause returns any data. To test whether your clause returns the results you expect, enter a clause, sync data, check your sync logs for errors, and iterate if necessary. We recommend that only developers with SOQL experience implement this filter.

See [WHERE](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_conditionexpression.htm) in SOQL and SOSL Reference.

## Export Commission Report Data for Integration with Other Systems

Access and integrate Spiff commission data with other systems more easily, such as automating payroll and powering analytics. With new Spiff Reporting API endpoints, automate the export and download of Spiff custom reports in .csv format. This enhancement helps you avoid repetitive manual downloads and connects your Spiff environment with more enterprise-scale tools.

**How:** To get started, create a custom report with the API use case.

![The New Custom Report window in Spiff, showing the API report use case](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_report_api.png)

Then, generate a Client ID and Client Secret for API access, and use those credentials to generate a bearer token for OAuth 2.0 authentication.

See [Get Started with Salesforce Spiff Reporting API](https://developer.salesforce.com/docs/sales/spiff/guide/reporting-api-get-started.html) in the Salesforce Spiff Developer Guide.

## Add Individual Users More Efficiently

Save time and avoid frustration when you include more people from your company in your Salesforce Spiff environment. Add individual users with only a few clicks. Previously, the only way to add individual users was to upload a spreadsheet with details, which was time-consuming for individual users.

**How:** On the Users page From the Admin menu, click **Edit** (1) and then click **Add User** (2) in the toolbar.

![The Users page in the Spiff Admin menu, showing the Add User button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_user_add.png)

See [Add a User Manually in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_user_add_manual.htm&release=264.0.0&type=5 "Create an individual user in Salesforce Spiff manually.")

## Audit Financial Reports for SOX Compliance with Confidence

Help make sure that your company provides a trusted auditing trail for your financial reporting of commission data. For Sarbanes-Oxley (SOX) Act compliance, each Spiff tabular report now includes an option to show the total number of rows in the report and the total value of the Commission Amount column. These enhancements are available in custom reports, expense reports, and the Leader dashboard.

**How:** In a report, turn on **Preview Data** and then turn on **View Totals in Footer** (1). The total numbers appear in the report footer (2).

![Spiff custom report, showing the View Totals in Footer option in the toolbar and the total rows and total amount in the footer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_report_sox.png)

See [Considerations for Creating and Managing Reports in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_report_considerations.htm&release=264.0.0&type=5 "Reports in Salesforce Spiff can have gaps and performance issues due to frozen statements, the amount of data you're working with, and the rules you're using.").

## View More Operational Transparency in the System Activity Log

Gain a more complete understanding of the data operations and performance in your Spiff environment. The System Activity Log now includes entries for team and plan assignments made with the API and for calculation start and end times.

See [Salesforce Spiff System Activity Log Events](https://help.salesforce.com/s/articleView?id=sales.spiff_log_events.htm&release=264.0.0&type=5 "Get information about specific auditable events in the System Activity Log.").