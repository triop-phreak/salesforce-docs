---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63d5297c32ed8f93e8dee9e82d223eb7a93bb6d3e5b7a8b661ed5f61922ca74e
title: Inventory Intelligence Analytics Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_intelligence_dashboards_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_intelligence_dashboards_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 710722b47e0223fcfc93173c7aa3d5d7480e8eabf5e27c69183dcf9d2c66cbe3
description: If you’re using Salesforce Omnichannel Inventory, use this dashboard to get insight into inventory performance. View data about inventory levels and orders across locations and units sold.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Inventory Intelligence Analytics Dashboard

If you’re using Salesforce Omnichannel Inventory, use this dashboard to get insight into inventory performance. View data about inventory levels and orders across locations and units sold.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Use filters to select locations and time periods (1). See the value of inventory items based on their importance to the business (2), and review charts that show stock supply (3). Understand more about your current inventory snapshot with filters for stock level, product, and product grade (4). Review your inventory and order levels by location (5) and for individual products (6).

![Shows the various parts of the dashboard, including filters, tabs, charts and tables.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_intel_inventory_dashboard.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:43.66812227074236%">
        <col style="width:56.33187772925764%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44935e71">INVENTORY KPI</th>

          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44935e74">CALCULATION</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="INVENTORY KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d44935e71 ">ABC Analysis by Product</td>

          <td data-label="CALCULATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d44935e74 ">
            <p>The value of inventory items based on their importance to the business.</p>
            <p>A-Grade
              are the top-selling products that account for 70%–80% of gross sales.</p>
            <p>B-Grade
              are products that account for 15%–25% of gross sales. </p>
            <p style="margin-bottom:0;">C-Grade are products
              that account for 5%–10% of gross sales.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="INVENTORY KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d44935e71 ">Out of Stock by Age</td>

          <td data-label="CALCULATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d44935e74 ">The number of days that the product was out of stock during the defined
            period.</td>

        </tr>
        <tr class="">
          <td data-label="INVENTORY KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d44935e71 ">Days of Supply</td>

          <td data-label="CALCULATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d44935e74 ">The number of days that the current inventory will last at the current rate of
            sales.</td>

        </tr>
        <tr class="">
          <td data-label="INVENTORY KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d44935e71 ">Low Stock by Days of Supply</td>

          <td data-label="CALCULATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d44935e74 ">Products with a Days of Supply less than 10 days.</td>

        </tr>
        <tr class="">
          <td data-label="INVENTORY KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d44935e71 ">Excess Stock by Days of Supply</td>

          <td data-label="CALCULATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d44935e74 ">Products with a Days of Supply greater than 180 days.</td>

        </tr>
        <tr class="">
          <td data-label="INVENTORY KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d44935e71 ">Average Unit Sold Per Day</td>

          <td data-label="CALCULATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d44935e74 ">The average number of inventory units sold each day over a specific
            period.</td>

        </tr>
        <tr class="">
          <td data-label="INVENTORY KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d44935e71 ">Sell-Through Rate</td>

          <td data-label="CALCULATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d44935e74 ">The percentage of inventory that was sold compared to what was available.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Shopper Intelligence Analytics Dashboard for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_intelligence_dashboards_customer.htm&release=264.0.0&type=5 "Understand the shopping behavior of your customers. Review data around active, at-risk, and churned customers.")
- [Product Intelligence Analytics Dashboard](https://help.salesforce.com/s/articleView?id=commerce.comm_intelligence_dashboards_product.htm&release=264.0.0&type=5 "Get insight into product performance and top-selling categories across regions. View data about low-selling products, product searches, and see which products are frequently bought together.")