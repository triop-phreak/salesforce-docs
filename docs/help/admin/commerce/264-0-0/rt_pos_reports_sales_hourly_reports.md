---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daa430649e881dcfae1b87eddb1d77811a7b155b20357d82898e3fe61d013cad
title: View Total Sales and Hourly Sales Reports in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_reports_sales_hourly_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_sales_hourly_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b949f7c2316ebeb8626a8d2daadf1a773be5d5c03eb41b18de91354e048f2b6
description: Configure and access total and hourly sales reports in the Point of Sale (POS) app.
products:
  - Commerce
release: "264"
---
# View Total Sales and Hourly Sales Reports in Point of Sale

Configure and access total and hourly sales reports in the Point of Sale (POS) app.

## Total Sales Report (GMV) in Point of Sale CMS

To get the report in Point of Sale CMS, go to **Reporting and Analytics > Revenue By Store And Register**. Select a store, and set the date range.

The report shows metrics for the store and each register. For a description and details of each metric, refer to [Sales Report Metrics.](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_sales_hourly_reports.htm&release=264.0.0&type=5 "Configure the Sales report in CMS and view it in the Point of Sale (POS) app.")

![The Revenue reports in Point of Sale CMS, both by store and by register.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reprots_total_sales_report.png)

## Access the Sales Report in Point of Sale

Configure the Sales report in CMS and view it in the Point of Sale (POS) app.

Prerequisites:

- Modern POS App Build: 8.9.1 or greater
- Platform Support: iPhone & iPad
- Offline Support: no

### Set up a Reports Deep Link in Point of Sale CMS

To view the Sales report on the POS app, configure a deep link:

1. Edit a layout or hamburger menu.
2. Using the deep link picker, go to **Reporting > Store and Register Sales Report**.
3. Set the link and save your changes.

### POS App Flow

On the app, tap the deep link to be directed to the report. Similar to the CMS report, the app shows the full store-level details as well as each register data only for that store.

![The Total Sales report in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_app_flow_reports.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip For a comprehensive list of all sales-related terminology, refer to [Sales Reporting Glossary of Terms](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_sales_reporting_glossary.htm&release=264.0.0&type=5 "To understand sales data, use this glossary of terms commonly seen in sales and app reports in Point of Sale.").

## Access the Hourly Sales Report in the POS App

Configure the Hourly Sales report in Point of Sale CMS and view it in the Point of Sale Point of Sale (POS) app.

Prerequisites

- Modern POS App Build: 8.9.1 or greater
- Platform Support: iPhone & iPad
- Offline Support: no

### Set up a Reports Deep Link in Point of Sale CMS

To view the Hourly Net Sales report on the app, configure a deep link:

1. Edit a layout or hamburger menu.
2. Using the deep link picker, go to **Reporting > Hourly Sales Report**.
3. Set the link and save your changes.

### POS App Flow

On the app, tap the deep link to be directed to the report. The report provides Net Sales of the store and the current register for the current day. ![The Hourly Sales Report in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_hourly_report_pos_app.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip For a comprehensive list of all sales-related terminology, refer to [Sales Reporting Glossary of Terms](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_sales_reporting_glossary.htm&release=264.0.0&type=5 "To understand sales data, use this glossary of terms commonly seen in sales and app reports in Point of Sale.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Anytime the device's time zone (**Settings > General > Date & Time**) is modified, restart your device and revisit the report. .