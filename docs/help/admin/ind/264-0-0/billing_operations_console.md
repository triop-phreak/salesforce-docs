---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6b136790bfe2edafc1438ae7a7f484610445c23b22287386593a29611b74d42
title: Billing Operations Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_operations_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_operations_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c49c676f025dd08d590db6713b82e505a593cfeec5d26d90e6b87e0f4b789b79
description: Monitor invoices, credit memos, and invoice schedules with ease. Manage billing transactions effectively with timely insights into revenue transaction log errors and failed invoices.
products:
  - Revenue Cloud
release: "264"
---
# Billing Operations Console

Monitor invoices, credit memos, and invoice schedules with ease. Manage billing transactions effectively with timely insights into revenue transaction log errors and failed invoices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

From the App Launcher, find and select **Billing**. From the navigation bar, click **Home**.

## Key Metrics

View key financial data in summary cards to quickly assess billing activities.

- Invoices: Track billing transactions with the total count and amount of invoices.
- Draft Invoices: Review the total count and amount of draft invoices before finalizing the invoices.
- Invoice Batch Runs: Monitor processing volume with the total number of completed batch runs.
- Credit Memos: Track issued credits with the total count and amount of credit memos.

## Invoice Management

Manage invoice schedules and batch runs within the console.

- Next Invoice Run: View the upcoming invoice runs. Schedule new invoices or deactivate invoices in this section.
- Invoice Batch Run Details: Review invoice batch run details for past runs. Retry document generation or recover failed batches from this section.

## Issue Resolution

Resolve invoice issues efficiently.

- Failed Invoices: Review invoices with processing errors, their status, account, and due date. Identify the issues and resolve them.
- Billing Revenue Transaction Error Logs: Review revenue transaction error logs related to billing transactions with details such as the error message, creation date, and related records. Analyze the information to troubleshoot and fix billing errors.

## Billing Metrics

View a summary of open billing activities.

- Number of Open Billing Cases: The total count of active billing-related cases.
- Open Disputes: The number of currently active disputes.
- Disputed Invoices: A count of the distinct invoices that have been disputed.
- Total Disputed Amount: The cumulative amount that’s currently in dispute.
- Navigation Link: A configurable link that directs users to a case landing page or a specific report.

## Filters

Use filters to customize the data shown on the dashboard.

- Date range: View data from the last 7, 14, or 30 days.
- Currency: View invoices, credit memos, and draft invoices in a specific currency.

![Billing\_Operations\_Console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_operations_console.png)