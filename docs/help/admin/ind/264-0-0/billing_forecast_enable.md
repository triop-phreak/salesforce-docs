---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0654638249982efabacc1cbaeaf2bbc727eb09c3a50ced73268d3a1aa4e1937f
title: Turn On Billing Forecast
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_forecast_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_forecast_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90e47d7eba958bfb993616f80e3adcf21437a3c95c46c8f3181fad615b2fc59b
description: Turn on Billing Forecast in Billing Settings so your org can generate forecast runs.
products:
  - Revenue Cloud
release: "264"
---
# Turn On Billing Forecast

Turn on Billing Forecast in Billing Settings so your org can generate forecast runs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156432e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156432e73 ">To turn on Billing Forecast:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156432e73 ">Billing Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Billing, and then select **Billing Settings**.
2. Turn on **Billing Forecast**.

After you turn on Billing Forecast, you can schedule billing forecast runs. To use the Billing Forecast Console, add Billing Forecast to Data 360. See [Schedule Billing Forecast Runs](https://help.salesforce.com/s/articleView?id=ind.billing_forecast_schedule.htm&release=264.0.0&type=5 "Create a billing forecast scheduler to run forecasts once or on a recurring schedule, then filter the billing schedules to include, similar to the invoice scheduler.") and [Add the Billing Forecast to Data 360](https://help.salesforce.com/s/articleView?id=ind.billing_forecast_data_360.htm&release=264.0.0&type=5 "Complete this setup if you want to review forecast data in the Billing Forecast Console, which uses Tableau Next.").