---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59dcc2c291c8fa1a5dd7600bb83fff4e3e4f8fc462e680a533e8769b7dadfec9
title: Access Sales Attribution Reports in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_reports_sales_attribution_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_sales_attribution_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c6472e63b0c909a414bf9a516e91ab9eb62bdd4f74fe062e619c48b39510029
description: Measure sales associate performance, predict commissions, and get a summary of sales and returns attributed to each associate in Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Access Sales Attribution Reports in Point of Sale

Measure sales associate performance, predict commissions, and get a summary of sales and returns attributed to each associate in Point of Sale CMS.

Point of Sale's [Associate Sales Attribution](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_track_sales_attribution.htm&release=264.0.0&type=5 "Set sales attribution at either the order level or the item level so associates can get credit for the sales they make and you can track their performance.") report allows merchants to predict commissions and measure performance. This comprehensive report is accessible on both the POS app and CMS. It presents a concise summary of sales and returns attributed to each sales associate, allowing merchants to view insights into their performance. The attributed sales ‌vary from the sales where the associate completed the transaction.

## Configure Sales Attribution Access in Point of Sale

Set up Point of Sale CMS to view sales attribution reports and analyze associate performance.

### Viewing Report in CMS

1. Go to **Store Management > Reporting and Analytics > Associate Sales Attribution Report**.
2. Customize the report by specifying the store, sale associate, associate role, and date/time.
3. To see additional details of an associate, select **SA Details** on the right side.

### Configuring Access in POS App

1. Edit a layout or a hamburger menu.
2. Using the deep link picker, go to **Store Associate > Associate Sales Attribution Report**.
3. Set and save the changes.

### Field Descriptions

The table lists the fields and their descriptions as seen in the report. For a comprehensive list of all sales-related terminology, see [Sales Reporting Glossary of Terms](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_sales_reporting_glossary.htm&release=264.0.0&type=5 "To understand sales data, use this glossary of terms commonly seen in sales and app reports in Point of Sale.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60303e172">Field</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60303e175">Descriptions </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d60303e172 ">Net Sales </td>

                  <td data-label="Descriptions" class="slds-cell-wrap" style="vertical-align:top;" headers="d60303e175 ">Gross Sales - Discounts - Refunds Excl. Tax</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d60303e172 ">Sales After Discounts </td>

                  <td data-label="Descriptions" class="slds-cell-wrap" style="vertical-align:top;" headers="d60303e175 ">
                    <p>Gross Sales - Discounts</p>
                    <p style="margin-bottom:0;">If Value Added Tax (VAT) is enabled for a merchant (<span class="menucascade"><strong class="uicontrol">Store Management &gt; Store Settings &gt; Tax</strong></span>), VAT taxes are automatically excluded from sales </p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d60303e172 ">Refunds Excl. Tax</td>

                  <td data-label="Descriptions" class="slds-cell-wrap" style="vertical-align:top;" headers="d60303e175 ">Amount refunded excluding tax</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d60303e172 ">Order Count</td>

                  <td data-label="Descriptions" class="slds-cell-wrap" style="vertical-align:top;" headers="d60303e175 ">Number of Sales or Exchange orders completed</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d60303e172 ">Refund</td>

                  <td data-label="Descriptions" class="slds-cell-wrap" style="vertical-align:top;" headers="d60303e175 ">Number of total refunded orders (includes return leg of an exchange. Refund count is
                    only for the attributed associate of the original order and not for the associate who
                    completes the refund</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d60303e172 ">Average Order Value (AOV)</td>

                  <td data-label="Descriptions" class="slds-cell-wrap" style="vertical-align:top;" headers="d60303e175 ">Sales After Discounts or Order Count</td>

                </tr>
              </tbody>
            </table>

## View Sales Attribution in the POS App

See how to view sales attribution reports in the point of sale (POS) app.

### Accessing Report

To access the report on the POS app, tap the deep link. The user is directed to a screen showing a list of all associates of the store with their data.

### Customizing Report by Date

The report allows date range filtering through the calendar at the bottom. Users can customize the filter by day, week, month, year, or a specific range. There's a maximum limit of 31 days for a specific range.

### View More Details

Tapping on an associate will display a detailed breakdown of their stats. If the selected associate has data for multiple stores, the report categorizes their data by store.

However, if there's data for only one store, the total summary section won't be displayed. Instead, it only shows the associate's tallies for that specific store.

## Sales Attribution Known Issues and Restrictions

Understand performance data discrepancies that can show in Point of Sale CMS.

The data (Net Sales, Order Count, Refund, and so on) displayed for an associate on the screen listing all associates sometimes differs from the data shown on the individual associate's screen. This difference happens because the screen listing all associates shows the Net Sales for the store the user is currently signed in to. The detailed screen for a specific associate shows the Net Sales based on their total performance across all stores they have worked in.