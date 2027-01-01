---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed7ed70b424774a9467a0aa1c795a253eb22f512fd7fda2449c6b98d73a650f2
title: Schedule Billing Forecast Runs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_forecast_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_forecast_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7184872776c581ff4d87de3460632338751cafe41a7ea825c1fb065c2599fdcb
description: Create a billing forecast scheduler to run forecasts once or on a recurring schedule, then filter the billing schedules to include, similar to the invoice scheduler.
products:
  - Revenue Cloud
release: "264"
---
# Schedule Billing Forecast Runs

Create a billing forecast scheduler to run forecasts once or on a recurring schedule, then filter the billing schedules to include, similar to the invoice scheduler.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d241656e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241656e73 ">To create and manage forecast schedules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241656e73 ">
              <p>Billing Operations User permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Billing Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you start, turn on Billing Forecast. Billing schedules and billing schedule groups must exist for the charges you want to forecast. Add Billing Forecast to Data 360 to view the Billing Forecast Console. See [Turn On Billing Forecast](https://help.salesforce.com/s/articleView?id=ind.billing_forecast_enable.htm&release=264.0.0&type=5 "Turn on Billing Forecast in Billing Settings so your org can generate forecast runs.") and [Add the Billing Forecast to Data 360](https://help.salesforce.com/s/articleView?id=ind.billing_forecast_data_360.htm&release=264.0.0&type=5 "Complete this setup if you want to review forecast data in the Billing Forecast Console, which uses Tableau Next.").

1. From the App Launcher, find and select **Billing Batch Schedulers**.
2. Click **New Billing Forecast Scheduler**.
3. Enter a scheduler name.
4. To start a one-time forecast run immediately, select **Start run now**. Otherwise, configure the start date, start time, time zone, and frequency.
5. To activate the scheduler, select **Active**.
6. Configure the target date, and any other schedule parameters that apply to your run.
    
    For Billing Forecast, you can set a target date up to 5 years. Target date is required for every forecast schedule. Invoice date and date offsets aren’t used for Billing Forecast. These options otherwise work similarly to invoice schedulers. See [Understand Invoice Date, Target Date, and Billing Period Count](https://help.salesforce.com/s/articleView?id=ind.billing_understand_target_date_and_billing_period_count.htm&release=264.0.0&type=5 "Before you schedule invoice batch runs, learn how invoice dates are determined, how billing schedules are selected, and how many billing periods are processed for each schedule. You can also process a specific number of billing periods without relying on a target date.").
7. Optionally, select **Recalculate All Forecast Lines**.
    
    This option that’s supported for Once frequency includes filtered billing schedules regardless of forecast status, and recalculates and overwrites existing forecast data. Use it when you need a complete refresh of forecasted data. This option isn’t selected by default, allowing for a faster incremental calculation for billing schedules where Forecast Status is Pending Forecast.
8. Click **Next**.
9. Filter billing schedules by criteria such as billing batch, charge type, legal entity, billing profile, or currency.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Billing Forecast doesn’t apply to milestone charges or usage charges. Those schedules are excluded even when Recalculate All Forecast Lines is selected.
10. Click **Schedule**.

When the forecast run completes, Billing Forecast records are available to review. From the App Launcher, find and select **Billing Forecasts**, and open a record. Open the related run from the scheduler in Billing Batch Schedulers. Billing Forecast runs also appear in Invoice Batch Runs with Job Type as Forecast. You can also review results in the [Billing Forecast Console](https://help.salesforce.com/s/articleView?id=ind.billing_forecast_console.htm&release=264.0.0&type=5 "Review projected charges across accounts, charge types, and billing periods, and see how cancellations change upcoming amounts.").

Forecasts cover projected charges for supported one-time and subscription billing schedules. Forecast amounts are calculated before tax and before credit memos or debit memos.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Don’t run an invoice batch run, a forecast run, or a catch-up bill run while another of these runs is in progress. Overlapping runs can produce inaccurate forecast data. You can still generate invoices while a forecast run is in progress.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

To check the progress of a forecast run, open the Forecast Batch Run, then click a job ID in the Batch Management Job field. To view all Batch Management jobs, from Setup, find and select **Monitor Workflow Services**.