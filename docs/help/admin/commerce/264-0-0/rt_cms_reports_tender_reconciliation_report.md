---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67e55555114eb13deb95572e92bc64a75c778bd2a63690e3aa2086a3d8a41ef3
title: Tender Reconciliation Report in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_reports_tender_reconciliation_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_tender_reconciliation_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32a5faf1cbc84e8ebdc36ec82b4913e074f7764a1eb17dc2b9ecdfbce2496e6b
description: Identify and investigate these mismatches by accessing detailed information, including transaction details, payment information, and authorization amounts related to each order.
products:
  - Commerce
release: "264"
---
# Tender Reconciliation Report in Point of Sale

Identify and investigate these mismatches by accessing detailed information, including transaction details, payment information, and authorization amounts related to each order.

The Tender Reconciliation Report in CMS highlights orders where the order total doesn't match the collected tenders. Such discrepancies can result from technical issues, rounding errors, and manual adjustments. Additionally, orders with partial payments or deposits are marked as discrepancies.

This report is part of the metrics displayed in Point of Sale's Sales Audit dashboard. [Learn More](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_order_reconciliation.htm&release=264.0.0&type=5 "Order Reconciliation in Point of Sale provides real time key sales audit metrics within the Sales Audit Dashboard, acting as a central hub for delving into specific reports.")

## Accessing Report

To accessthe report, go to **Store Management > Reporting and Analytics > Tender Recon Report**.

## Managing Report

Users can filter the report by date/time, order ID, store, and transaction type. The report data can be grouped by order ID or date. If grouped by order ID, results are listed for each order. If grouped by date, data is aggregated for all orders within the selected date range.

## Grouping by None

If the report is grouped by none, it displays results by order ID.

## Grouping by Date

If the report is grouped by date, results are displayed with the most recent dates at the top.

## Column Descriptions

Next is a table of the available columns in the report:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259038e100">Column</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259038e103">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e100 ">Order ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e103 ">Unique identifier for each order</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e100 ">Transaction Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e103 ">Indicates whether the transaction is a sale or a return. For exchanges, a return (if money is returned to the customer after the exchange) and a sale order are automatically generated. Discrepancies in the sale order will be listed as a sale in the report, while discrepancies in the return order will be listed as a return.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e100 ">Date/Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e103 ">Date and time of the transaction</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e100 ">Order Total</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e103 ">Total value of the order</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e100 ">Tender Total</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e103 ">Sum of tender value for all payment methods</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e100 ">Merchant Over</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e103 ">
              <p>Total value merchant overpaid for an order
              </p>
              <ul>
                <li>For sales, if the tender total exceeds the order total</li>

                <li>For returns, if the order total exceeds the tender total</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e100 ">Merchant Short</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e103 ">
              <p>Total amount merchant owes for an order
              </p>
              <ul>
                <li>For sales, if the order total exceeds the tender total</li>

                <li>For returns, if the tender total exceeds the order total</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e100 ">Tender</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259038e103 ">There will be columns for each type of payment (for example cash, credit card, gift card, exchange, random, finance, check, reward card, store credit, and so on). These columns will show the amount collected by that payment type.</td>

          </tr>
        </tbody>
      </table>

You can view the tender details for a specific order by clicking Details under the last column in the report. This will open a window displaying the transaction ID, payment ID, payment method, payment status, request ID, and amount authorized with the tender. This detailed view is only available if the report is grouped by "None."