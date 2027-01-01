---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 526d598cb0d21292c831664e9fa7d6aed7d5363a3c9a30da2923e40fc9e89fe0
title: Invoice Aging Summaries on Accounts and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_aging.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_aging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86ea382333aa17e0407cc4c8d8a1db3ce27d2da113af4aabf934bf7974f7328e
description: See an aging summary of account invoices so that sales reps and accounts receivable teams can prioritize collections without opening each invoice. The Invoice Aging for Account component shows invoice counts, overdue invoices, aging buckets, and average and maximum invoice age on Account and Order pages.
products:
  - Revenue Cloud
release: "264"
---
# Invoice Aging Summaries on Accounts and Orders

See an aging summary of account invoices so that sales reps and accounts receivable teams can prioritize collections without opening each invoice. The Invoice Aging for Account component shows invoice counts, overdue invoices, aging buckets, and average and maximum invoice age on Account and Order pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

The Invoice Aging for Account component shows an aging summary of account invoices so that sales reps and accounts receivable teams can identify overdue invoices without reviewing individual records. To view the summary, you need the Billing Admin or Billing Operations User permission set. Your Salesforce admin adds the component in Lightning App Builder. See [Add Invoice Aging for Account to an Account or Order Page](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_aging_component.htm&release=264.0.0&type=5 "Add the Invoice Aging for Account component to an Account or Order page in Lightning App Builder. Sales reps and accounts receivable teams then see overdue invoices, aging buckets, and average invoice age without opening individual invoice records.").

The component is available on Account and Order record pages. On an Order page, it shows aging data for the associated account. The component includes:

- **Total Invoices:** Total count of invoices.
- **Open Invoices:** Count of unsettled invoices.
- **Overdue Invoices:** Count of past-due invoices.
- **Aging Breakdown:** A bar chart that groups open invoices into four aging buckets based on invoice date.
- **Average Invoice Age** and **Maximum Invoice Age:** Measured in days.

![Invoice Aging for Account component with invoice counts, an aging bar chart, and average and maximum invoice age.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_invoice_aging_for_account_component.png)

## Aging Buckets

By default, aging buckets use 30-day increments: less than 30 days, 30 to 60 days, 60 to 90 days, and more than 90 days. Your Salesforce admin can change the bucket duration to match your business requirements.