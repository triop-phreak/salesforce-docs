---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a512b5268db716fa678fe5a1bfe3b6559306519a0c71d7b3eed3211d240d4965
title: Set Decimal Places for Numbers in Dashboard Charts, Tables, and Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_set_decimal_places.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_set_decimal_places.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55303d1727f33b52a3c48d198aeacc14cee84f5632791cb20193fddc5e33344c
description: Because 14.11B is greater than 14B and the difference between 90%, 90.1%, and 90.10001% matters, choose how many decimal places appear after numbers in dashboard widgets.
products:
  - Cross Cloud
release: "264"
---
# Set Decimal Places for Numbers in Dashboard Charts, Tables, and Metrics

Because 14.11B is greater than 14B and the difference between 90%, 90.1%, and 90.10001% matters, choose how many decimal places appear after numbers in dashboard widgets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79285e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79285e62 ">To create dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79285e62 ">Run Reports AND Create and Customize Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79285e62 ">To edit and delete dashboards that you created:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79285e62 ">Run Reports AND Create and Customize Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79285e62 ">To edit and delete dashboards that you created in public folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79285e62 ">Edit My Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79285e62 ">To edit and delete dashboards that you didn’t create in public folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79285e62 ">Manage Dashboards in Public Folders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79285e62 ">To create, edit, and delete dynamic dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79285e62 ">Manage Dynamic Dashboards</td>

          </tr>
        </tbody>
      </table>

1. Edit or create a dashboard.
2. Edit a dashboard widget, or add one by clicking **\+ Widget**.
3. For Decimal Places, select a number from 0 through 5. To let Salesforce set the decimal precision, select**Automatic**. Some widgets, such as donut charts, have the option to display percentages. Setting decimal places doesn’t change how many decimal places appear after these percentages.
4. Click **Update**. (If you're adding a widget, click **Add**.)
5. Click **Save**.

The dashboard widget now displays up to 5 decimal places.

![Edit Component window, showing the decimal places setting and results preview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_dashboards_decimal_precision.png)

Some charts may display shortened numbers with a unit symbol.

  
| Symbol | Unit | Example |
| --- | --- | --- |
| K | Thousand (10^3) | 4K = 4,000 |
| M | Million (10^6) | 4M = 4,000,000 |
| B | Billion (10^9) | 4B = 4,000,000,000 |
| T | Trillion (10^12) | 4T = 4,000,000,000,000 |
| P | Quadrillion (10^15) | 4P = 4,000,000,000,000,000 |
| X | Quintillion (10^18) | 4X= 4,000,000,000,000,000,000 |
| Z | Sextillion (10^21) | 4Z = 4,000,000,000,000,000,000,000 |
| Y | Septillion (10^24) | 4Y = 4,000,000,000,000,000,000,000,000 |
| m | Thousandth (10^-3) | 4m = 0.004 |
| μ | Millionth (10^-6) | 4μ = 0.000004 |
| n | Billionth (10^-9) | 4n = 0.000000004 |
| p | Trillionth (10^-12) | 4p = 0.000000000004 |
| f | Quadrillionth (10^-15) | 4f = 0.000000000000004 |
| a | Quintillionth (10^-18) | 4a = 0.000000000000000004 |
| z | Sextillionth (10^-21) | 4z = 0.000000000000000000004 |
| y | Septillionth (10^-24) | 4y = 0.000000000000000000000004 |