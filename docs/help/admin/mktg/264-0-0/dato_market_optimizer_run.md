---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1276b0bcec57db63f6561b7d053352900355ebba7b1ee315b60f6e93d46d228c
title: Run the eCommerce Optimizer App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_market_optimizer_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_market_optimizer_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6761bb54009c9692f21e8eb8db86a4d32db48863bd8da55356804dc93eb81b7e
description: Run the eCommerce Optimizer app to see which channels and platforms are generating the most optimized ROAS on your ecommerce sites
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Run the eCommerce Optimizer App

Run the eCommerce Optimizer app to see which channels and platforms are generating the most optimized ROAS on your ecommerce sites

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93658e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93658e38 ">To run Marketplace apps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93658e38 ">Admin, Power User, or Viewer</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Cloud Intelligence, on the Marketplace tab, select **Apps**.
2. Click **Installed Solutions**, and then select the **eCommerce Optimizer** app.
3. Filter the app page by date.
4. View the data:

- Conversion data:
    - **Conversions** – The total conversions for the time period. A conversion is an event that occurred as a result of a touchpoint event.
    - **Revenue** – The total revenue from the conversion for the time period. (If a revenue KPI doesn’t exist, no data appears here. )
    - **Avg Customer Journey** – The average time it took for all customers from the first touchpoint to the conversion.
    - **Avg Events Until Conversion** – The average number of events that occurred from the touchpoint to the conversion.
    - **Conversion Number and Sum of Revenue Over Time** – A comparison between the total conversions and sum of revenue over time. It also identifies the dates when your revenue increased or decreased.
- Touchpoint data:
    - **Touchpoint name** – Select a touchpoint to view data for.
    - **Breakdown** – Select a breakdown you defined during setup. For example, if you define a breakdown for a campaign, it appears here. You can then select a specific campaign that you want to focus on.
    - **Number of Conversions Over Touchpoints** – A comparison between the number of conversions per touchpoint.
    - **Sum of Revenue Over Touchpoints** – The sum of revenue per touchpoint
- Breakdown data:
    - **Breakdown selection** – Select a breakdown to drill down to view specific data. (If you didn’t define breakdowns during setup, this section appears with no data.)
    - **Number of Conversions Over Breakdown** – The number of conversions for the breakdown that you selected.
    - **Sum of Revenue Over Breakdowns** – The revenue for the breakdown.
    - **Sum of Revenue** – A comparison between the different touchpoints and breakdowns according to the total revenue. For example, you can see which campaigns had the highest revenue via the Email touchpoint and which had the highest revenue for the SMS touchpoint.
    - **Top 10 Breakdowns** – A list of the top 10 breakdowns.