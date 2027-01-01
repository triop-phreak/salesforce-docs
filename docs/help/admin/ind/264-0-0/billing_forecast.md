---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48c6e48f4617c08b94dc8f1d990c459f3e8f5a5a7215563eaaf99f5766be671b
title: Billing Forecast
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_forecast.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_forecast.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acf8bcab902011fe2910bc1546b2af358c010f8143207a4b46d2958abd4c7d17
description: Billing Forecast estimates upcoming invoice charges before invoices are created. Review projected charges to understand expected billing and discuss estimates with customers.
products:
  - Revenue Cloud
release: "264"
---
# Billing Forecast

Billing Forecast estimates upcoming invoice charges before invoices are created. Review projected charges to understand expected billing and discuss estimates with customers.

### Required Editions

Billing Forecast estimates upcoming invoice charges before invoices are created. Finance and sales teams can review projected charges, including new sales, amendments, renewals, and cancellations, to plan expected billing and discuss estimates with customers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

Billing Forecast doesn’t apply to milestone charges or usage charges.

- **[Turn On Billing Forecast](https://help.salesforce.com/s/articleView?id=ind.billing_forecast_enable.htm&release=264.0.0&type=5)**  
    Turn on Billing Forecast in Billing Settings so your org can generate forecast runs.
- **[Add the Billing Forecast to Data 360](https://help.salesforce.com/s/articleView?id=ind.billing_forecast_data_360.htm&release=264.0.0&type=5)**  
    Complete this setup if you want to review forecast data in the Billing Forecast Console, which uses Tableau Next.
- **[Schedule Billing Forecast Runs](https://help.salesforce.com/s/articleView?id=ind.billing_forecast_schedule.htm&release=264.0.0&type=5)**  
    Create a billing forecast scheduler to run forecasts once or on a recurring schedule, then filter the billing schedules to include, similar to the invoice scheduler.
- **[Use the Billing Forecast Console](https://help.salesforce.com/s/articleView?id=ind.billing_forecast_console.htm&release=264.0.0&type=5)**  
    Review projected charges across accounts, charge types, and billing periods, and see how cancellations change upcoming amounts.
- **[Example: Preview Projected Billing Charges](https://help.salesforce.com/s/articleView?id=ind.billing_forecast_example.htm&release=264.0.0&type=5)**  
    Explore an example that shows how a billing team reviews subscription charges after an amendment and a cancellation.
- **[Recover Billing Schedules](https://help.salesforce.com/s/articleView?id=ind.billing_forecast_recover.htm&release=264.0.0&type=5)**  
    Update Forecast Status from Processing to Pending Forecast or Forecasted so stuck billing schedules can be included in the next forecast run.
- **[Generated Forecast Details](https://help.salesforce.com/s/articleView?id=ind.billing_forecast_details.htm&release=264.0.0&type=5)**  
    Each Billing Forecast record shows a projected charge from a forecast run, including the related Forecast Batch Run and Forecast Status.