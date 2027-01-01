---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5beb322823d6993b0d5478995f77089f86c7f0c24cf918e5630fd35f786b8367
title: Generated Forecast Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_forecast_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_forecast_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56e90fc252fa799157b6f350a7da834f175e2e17ae732cea51c05f107172e710
description: Each Billing Forecast record shows a projected charge from a forecast run, including the related Forecast Batch Run and Forecast Status.
products:
  - Revenue Cloud
release: "264"
---
# Generated Forecast Details

Each Billing Forecast record shows a projected charge from a forecast run, including the related Forecast Batch Run and Forecast Status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

From the App Launcher, find and select **Billing Forecast**. You can also review related Billing Forecast records from the Billing Schedule, Billing Schedule Group, Invoice Batch Run, Order, Quote, and Account record pages.

Each Billing Forecast record is associated with a Forecast Batch Run, the run that created the record. Open that run from the Billing Forecast record, from the scheduler in Billing Batch Schedulers, or from Invoice Batch Runs.

Forecast Status on the billing schedule shows where the schedule is in the forecast process.

- Pending Forecast: The schedule is queued for a forecast run.
- Processing: A forecast run is in progress for the schedule.
- Forecasted: The schedule reflects current forecast data.
- Error: The forecast run failed for the schedule.

Use last forecast run target date on the billing schedule to see the target date from the most recent forecast run that processed the schedule. The next forecast run also includes billing schedules in error, and schedules whose last forecast run target date is earlier than this run’s target date.

If Forecast Status remains Processing after a run fails, see [Recover Billing Schedules](https://help.salesforce.com/s/articleView?id=ind.billing_forecast_recover.htm&release=264.0.0&type=5 "Update Forecast Status from Processing to Pending Forecast or Forecasted so stuck billing schedules can be included in the next forecast run.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The Legal Entity Accounting Period field on Billing Forecast isn’t populated automatically. Set the value on the Billing Forecast record, or use your own automation to populate it.

When a forecast run processes a billing schedule, it replaces that schedule’s Billing Forecast records starting with the earliest billing period the run generates. Forecast lines for earlier billed periods stay. Billing schedules that aren’t included in the run, or that have Forecast Status set to Error, keep their existing Billing Forecast records. Running the same forecast twice doesn’t create duplicate records.

If you generate a draft invoice for a charge that’s already in Billing Forecast, Forecast Status doesn’t change, and the existing forecast line stays. That line remains until you post the invoice and a later forecast run processes the billing schedule.

When you post an invoice or change the billing schedule, billing schedule group, billing arrangement, billing profile, or account, the system sets Forecast Status to Pending Forecast. Posted invoices show amounts already billed, and Billing Forecast shows projected amounts. After you post an invoice, the related forecast line can still appear until the next forecast run processes that billing schedule.