---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db25b7c25dd0625ccae8162303137ba879e32106a506b3061db8ec88e0a598bc
title: View Electronic Journal Report Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_reports_ej_report_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_ej_report_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01ea4411ef0b46559418b45552e824562f5353110b02b2d4949dab6d852cd520
description: Generate order reports and analyze sales data by time. Generate reports such as store, store associates, and products sold to gain insights into your business performance.
products:
  - Commerce
release: "264"
---
# View Electronic Journal Report Builder

Generate order reports and analyze sales data by time. Generate reports such as store, store associates, and products sold to gain insights into your business performance.

These reports are available:

- **Store**: This will generate a report that includes the store ID, name, Gross Sales, order count, and AOV.
- **Store Associates**: This will generate a report that includes the associate ID, store name, associate ID, Gross Sales, and order count.
- **Products Sold**: This will generate a report that includes the product ID, product name, and units sold.
- **Top Performing Stores**: This will generate a report that includes five stores with the highest Gross Sales.
- **Under-Performing Stores**: This will generate a report that includes the five stores with the lowest gross sales.
- **Top Performing Associates**: This will generate a report that includes five associates with the highest Gross Sales.
- **Under-Performing Associates**: This will generate a report that includes five associates with the lowest Gross Sales.

## Using the Report Builder

1. Go to **Store Management > Reporting & Analytics > Report Builder**.
2. Select a **Report Type** from the dropdown.
3. Specify a time period and time zone.
4. (Optional) You can further filter the report by a specific store or location by checking **Filter by Store** or **Filter by Location**.
5. Select **GENERATE REPORT**.![Sn Electronic Journal Store Report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_reports_generated_report.png)

For a comprehensive list of updated sales terminology and definitions, refer to this [glossary](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_sales_reporting_glossary.htm&release=264.0.0&type=5 "To understand sales data, use this glossary of terms commonly seen in sales and app reports in Point of Sale.").

## Products Sold

Point of Sale added a new filter to the Products Sold report that enhances search result granularity. This type of report can, for example, generate a view of all cash tips received in a specific period. For other use cases of this report, see this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_orders_top_styles_report.htm&release=264.0.0&type=5 "Identify popular products and optimize inventory. Use the report in Point of Sale CMS to view product title, style, units sold, and gross sales data. In the point of sale (POS) app, filter the report by SKU or style and display results for the current store or all stores.").

To generate a report of cash tips:

1. Go to **Store Management > Reporting & Analytics > Report Builder**.
2. Under **Report Type** select **Products Sold.**
3. Specify a time period and time zone.
4. Check **Filter by Store** and select a store.
5. Check **Filter by Product** and under where the attribute is, select **Product Class**.
6. Under **Product Class**, select **Cash Tip**.
7. Under **Group Report Type**, select **Product**.
8. Select **GENERATE REPORT**.![A Generated Products Sold Report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_reports_product_sold_report.png)