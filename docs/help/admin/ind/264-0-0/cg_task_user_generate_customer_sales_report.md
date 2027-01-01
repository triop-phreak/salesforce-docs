---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c9bbf5c00b5d102a3e9bb8ed4567dd8df7fce7a65c863b2e506a93d2be0dbf0
title: Generate a Customer Sales Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_generate_customer_sales_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_generate_customer_sales_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d206b29c85f12e07efaac2f3bceb65e57d543b08656c480e1205b48d24a4ef3c
description: A customer sales report shows the sales graph for a customer. Use this report to analyze month-wise sales data for a customer, and compare last year’s sales with the current year's sales. You can view the data of the previous year, past months, and the current month.
products:
  - Consumer Goods
release: "264"
---
# Generate a Customer Sales Report

A customer sales report shows the sales graph for a customer. Use this report to analyze month-wise sales data for a customer, and compare last year’s sales with the current year's sales. You can view the data of the previous year, past months, and the current month.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35143e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35143e63 ">To create a customer sales report:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35143e63 ">
              <p>CGCloud Sales User </p>
              <p style="margin-bottom:0;">OR </p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User</p>
            </td>

          </tr>
        </tbody>
      </table>

A customer sales report pulls data from the [Account\_Sales\_Data](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_objects_cgcloud__account_sales_data__c.htm?q=Account_Sales_Data) object. This object contains information about the monthly sales volume of a customer. The information is captured in the object through custom project work.

1. From the main menu, tap **Reports**.
2. Tap **Customer Sales**.
3. To select a customer, tap **Customer**.
    
    By default, the currency is shown in USD.
    
    ![Customer sales report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/consumer_goods_retail_user/images/cg_customer_sales_report.png)