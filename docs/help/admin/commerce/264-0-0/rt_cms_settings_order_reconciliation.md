---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a737562a225af07abc48e0f01b3161c62e23fceae601220404bd410a3983c6fd
title: Order Reconciliation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_order_reconciliation.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_order_reconciliation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 275e0a2953ed2cff32a4bb2e01cefd14ce6b823a701157ac12982bbfc6ba47ef
description: Order Reconciliation in Point of Sale provides real time key sales audit metrics within the Sales Audit Dashboard, acting as a central hub for delving into specific reports.
products:
  - Commerce
release: "264"
---
# Order Reconciliation

Order Reconciliation in Point of Sale provides real time key sales audit metrics within the Sales Audit Dashboard, acting as a central hub for delving into specific reports.

## The Sales Audit Dashboard

To Access Point of Sale's select **Sales Audit**. Users can configure the dashboard's date range, choosing from preset options like yesterday, the last seven days, the current month, last month, or year-to-date (YTD). The default date range will display data up to the current day. A custom date range can also be applied.![The Sales Audit Dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_sales_audit.png)

## Sales Audit Widgets

Sales Audit Dashboard provides real time key sales audit metrics within Point of Sale. It acts as a central hub for users to delve into specific reports. This includes a snapshot overview of your sales and orders, allowing you to drill down into details and highlight discrepancies that require further analysis. The dashboard exclusively focuses on Point of Sale orders, excluding ecommerce orders.

## Overall Sales

This section displays the overall metrics of a business. It includes metrics such as total sales orders, total refund orders, gross revenue, net revenue, sales after discounts, and net sales. For details on how these metrics are calculated, refer to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_sales_reporting_glossary.htm&release=264.0.0&type=5 "To understand sales data, use this glossary of terms commonly seen in sales and app reports in Point of Sale.").![The Overall Sales Window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_overall_sales.png)

## Payment Tender Recon

This section displays the number of orders with mismatched sales reconciliation and the total dollar amount of these discrepancies. It highlights discrepancies where the value of an order doesn't match the value of collected tenders. For example, if only $69 was collected for a sale of $70 in merchandise, a mismatch shows up. You can drill down into specific orders and mismatches, comparing merchandise totals against tender totals. The link on this widget will direct you to the [Tender Reconciliation Report](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_tender_reconciliation_report.htm&release=264.0.0&type=5 "Identify and investigate these mismatches by accessing detailed information, including transaction details, payment information, and authorization amounts related to each order.") that drills down into specific orders that have mismatched collections.

![The Payment Teder Recon Window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_payment_tender_recon.png)

## Payment Recon

This metric matches collected tenders against those requested from payment gateways. It indicates the number of orders with payment reconciliation issues and the total dollar value of these discrepancies. You can access detailed analysis through the [Payment Reconciliation report](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_payment_reconciliation_report.htm&release=264.0.0&type=5 "Confirm the accuracy of financial data and identify inconsistencies among the Retail Cloud order amount, the amount requested to the payment gateway, and the amount collected by a processor.").![The Payment Recon Window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_payment_recon.png)

## Failed Orders

This section represents failed orders requiring manual review from the merchant. It shows the number of failed orders requiring manual review and provides a link to the corresponding report for failed orders. Orders marked for manual review can require manual processing for refunds or collections with customers.

![The Failed Orders Window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_failed_orders.png)