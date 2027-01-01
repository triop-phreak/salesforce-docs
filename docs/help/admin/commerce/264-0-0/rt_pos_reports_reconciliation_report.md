---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48a4d86258e59eba19cec915f63a265d601c82f1da90a8167d6ed5802734b798
title: Access Reconciliation Report on the POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_reports_reconciliation_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_reconciliation_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02d15bf692c5ccaa0fbad343cd3a7bed38faa4cfd2e5e84e528e0772ea458b46
description: View key fields from from any of the past seven days in the reconciliation report and print it on a receipt printer.
products:
  - Commerce
release: "264"
---
# Access Reconciliation Report on the POS App

View key fields from from any of the past seven days in the reconciliation report and print it on a receipt printer.

Prerequisites:

- Modern POS App Build: 8.7.1 or above
- Platform Support: iPhone & iPad
- Offline Support: No

Not all fields are present in this report and full reconciliation can be done within Retail Cloud CMS. Additionally, allow up to 15 minutes for recent sales to be accurately reflected in the report.

To configure a deep link to access the report on the POS app.

1. In CMS, edit a layout or hamburger menu.
2. Using the deep link picker, go to **Store Associate > Reconciliation Report**.
3. Set and save your changes. ![The Reconciliation Report deep link that you select in the Store Associate section in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_store_associate_reconciliation.png)

## Manage the Reconciliation Report in Point of Sale

View the report data by selecting the deep link configured in CMS.

When the deep link is tapped within the POS app, the associate sees a screen like the one below.

![The Reconciliation Report showing in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_report_reconcililiation_report_app.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip For a comprehensive list of all sales-related terminology, please refer to [Sales Reporting Glossary of Terms](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_sales_reporting_glossary.htm&release=264.0.0&type=5 "To understand sales data, use this glossary of terms commonly seen in sales and app reports in Point of Sale.")

### Filtering Report

The user may also select any date from the most recent trailing seven days by tapping the calendar at the bottom of the screen, as shown below.

![Filtering the Reconciliation Report in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_reconciliation_report_filtering.png)

For app builds 10.5.1 and later, the report can be filtered by order type:

- **In Store**: Filters sales metrics for in-store purchases and refunds for in-store returns.
- **Endless Aisle**: Filters sales metrics for endless aisle purchases and refunds for returns from endless aisle orders.
- **Mixed Cart**: Filters sales metrics for mixed cart purchases and refunds for mixed cart returns.
- **Web (BORIS)**: Filters refunds for items returned in-store that were originally purchased online

![Select the Order Type of filters to show in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_filter_type_reconciliation_report.png)

### Printing Report

The same data presented on the screen can be printed on the receipt using **Print Report**. The app prints a receipt like the one shown below on the printer connected to the POS app.

![The Reconciliation Report as shown on a printed receipt.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_printing_report.png)

### Known Report Issues and Restrictions

- A4 printing of the sales report is not supported on the POS app.
- The **Reconciliation Report** receipt is not supported for Fiscal printers.
- It can take few seconds to show the updated details on the report screen when after any transaction is done.
- **Sales** and **Reconciliation Report** receipts cannot be configured via layouts. Receipt customization can be done in the receipt settings of the selected app config by going to **Modules > POS > Receipt Configuration**.
- BORIS return transactions are tracked in the **TLog** and **Electric Journal** reports. However, they are not part of the Reconciliation report.