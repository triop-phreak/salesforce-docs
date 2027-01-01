---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 564de0e324219a59f3cd66655826a006e4ccbfe0acb92954637a2bb36e062e47
title: Use the Billing Forecast Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_forecast_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_forecast_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6259d2a45a429dd0c166a062f357c1f57122c7e538880058ba15ee705c1317a
description: Review projected charges across accounts, charge types, and billing periods, and see how cancellations change upcoming amounts.
products:
  - Revenue Cloud
release: "264"
---
# Use the Billing Forecast Console

Review projected charges across accounts, charge types, and billing periods, and see how cancellations change upcoming amounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

To view the Billing Forecast Console, you need the Tableau Next Consumer license. Users who create or edit dashboards and semantic models need the Tableau Next Creator license. See [Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5&language=en_US).

Turn on Billing Forecast and run the forecast scheduler at least once so that forecast data is available. Your org must have Data 360 enabled and connected. See [Build your Data Cloud Connection](https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_build_data_cloud_connection.htm&release=264.0.0&type=5 "Configure your Data 360 connection for Revenue Cloud .").

After you enable Billing Forecast, deploy the Billing Forecast Console. See [Add the Billing Forecast to Data 360](https://help.salesforce.com/s/articleView?id=ind.billing_forecast_data_360.htm&release=264.0.0&type=5 "Complete this setup if you want to review forecast data in the Billing Forecast Console, which uses Tableau Next.").

The console gets Billing Forecast data from Data 360. After a forecast run writes records in your Salesforce org, there can be a delay before those records appear in the dashboard.

From the App Launcher or the Billing app navigation bar, find and select **Billing Forecast Console**.

Amounts in the dashboard are shown in the Salesforce org default currency. To create a scheduler from the console, click **New Billing Forecast Scheduler**.

## Filters

Use the filters at the top of the dashboard to focus on a specific data.

- Date Range: Limit the dashboard to a selected period of projected billing. The default is Next 90 Days.
- Legal Entity: Show forecast data for one or more legal entities.
- Account: Show forecast data for one or more accounts.
- Charge Type: Show forecast data for one or more charge types, such as Recurring or One-Time.
- Billing Frequency: Show forecast data for one or more billing frequencies, such as monthly or yearly.
- Category: Show forecast data for one or more line categories, such as Original, Amendment, Renewal, or Cancellation.

## Summary Cards

The console shows three summary cards.

- Total Forecasted Billings: The net projected amount and the number of forecast lines.
- Recurring Billing Contribution: The projected amount from termed and evergreen subscriptions, and how many of the total lines are recurring.
- Cancellation Impact: The reduction in projected billings from cancellations, and the number of cancelled lines.

The chart shows projected amounts by billing period. Group the amounts by Charge Type, Legal Entity, Currency, or Category. Charge Type is selected by default.

## Billing Forecast Details

The details table lists the projected charge lines that make up the dashboard totals for the filters you applied. The heading shows that line count. For each line, you can review billing period, charge type, billing frequency, account, legal entity, quantity, unit price, charge amount, currency, and category.

![Billing Forecast Console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_forecast_console.png)