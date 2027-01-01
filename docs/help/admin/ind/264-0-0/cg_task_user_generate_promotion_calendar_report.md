---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6caef2035a241ac24fc9df0d20f89a6cf72fe1d394783f52ca10e8c1798a3710
title: Generate a Promotion Calendar Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_generate_promotion_calendar_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_generate_promotion_calendar_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e84e5803d06a4f421fbcb84a51fe5dc58c08ebf6b6812725a2c34b186561c4c
description: A promotion calendar report is a graphical representation of the promotions that are valid for a period for a customer. The maximum number of days that are considered for a report is 180 days. The period is calculated as Visit Start Date + Promotion Finding Lead Time. You can view promotions report for either a customer or a customer set.
products:
  - Consumer Goods
release: "264"
---
# Generate a Promotion Calendar Report

A promotion calendar report is a graphical representation of the promotions that are valid for a period for a customer. The maximum number of days that are considered for a report is 180 days. The period is calculated as Visit Start Date + Promotion Finding Lead Time. You can view promotions report for either a customer or a customer set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23393e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23393e63 ">To create promotion calendar report:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23393e63 ">
              <p>CGCloud Sales User </p>
              <p style="margin-bottom:0;">OR </p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the main menu, tap **Reports**.
2. Tap **Promotion Calendar**.
3. To select a customer, tap **Customer**.
    
    The promotion calendar report opens only if promotion information is available for the selected customer on the device. If the relevant promotion information isn’t available on the device, you can request the data. If you request the data, the system downloads promotion information on the device for the selected customer. Only the promotions whose status is Committed are shown in a report.
    
    In a report, 25 promotions are shown for tablets and 20 promotions for phones. If the number of promotions exceeds this limit, then a note is shown.
4. To view the promotion information, tap a promotion bar.
    
    The Type field shows the description of the promotion template that's used to create the promotion.
    
    ![Promotion calendar report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/consumer_goods_retail_user/images/cg_promotion_calendar_report.png)