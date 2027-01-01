---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7a04df4e7390aabf361752953996a040787b65e83b7eed1a103fbf5c5658119
title: Understand Discount Distribution Service Terms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_understand_discount_distribution_service_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_understand_discount_distribution_service_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 760cc1dd17df5737971497979316f13ed809070ab445f88091d4613332dbdfef
description: Familiarize yourself with the variables and terminology you'll encounter when you configure a pricing procedure to calculate discounts using the Discount Distribution Service element.
products:
  - Revenue Cloud
release: "264"
---
# Understand Discount Distribution Service Terms

Familiarize yourself with the variables and terminology you'll encounter when you configure a pricing procedure to calculate discounts using the Discount Distribution Service element.

Here are the variables that are specific to and important to know when you use the Discount Distribution Service element in your pricing procedure.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:37.3134328358209%">
          <col style="width:62.68656716417911%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38752e44">variable</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38752e47">description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d38752e44 ">Header Distribution Type</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38752e47 ">This variable indicates the discount amount to be removed from the
              ItemNetTotalPrice or NetUnitPrice variable.</td>

          </tr>
          <tr class="">
            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d38752e44 ">Header Discount Type</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38752e47 ">
              <p>This variable indicates the type of discount that can be applied. There are three
                possible values: Amount, Percentage, and Override. </p>
              <p style="margin-bottom:0;">If you select the Override option, you'll also need to provide a variable for the
                Header Subtotal. The Header Subtotal variable contains the subtotal amount from
                which the target discounts are deducted.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d38752e44 ">Header Distribution Logic</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38752e47 ">This variable defines the distribution method for the discount. The values you
              can apply are Equal or Proportionate.</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Map the Input Unit Price input variable when the Net Unit Price variable is mapped (either in the Pricing Setting element or here). If you don't, the service will return an empty value, and as a result, the Waterfall view will display a null value for the Net Unit Price of the line item.

You can control the distribution logic of the discounts as follows:

 
| Logic | description |
| --- | --- |
| Equal | In this distribution logic, the discount is applied equally across all line items. |
| Proportionate | In this distribution logic, the discount applied at the quote level (header) is allocated to individual line items based on their respective list prices. Basically, items with higher values receive a larger portion of the discount compared to those with lower values. This ensures the discount is distributed proportionally to each line item’s contribution to the total quote value. |

When you set floor limits, you’ll need to map these tags in the procedure.

 
| Variable | description |
| --- | --- |
| Minimum Net Unit Price | This variable indicates the minimum net unit price that can be set for a line item. No discount can be applied below this price. This must be of currency type. |
| Total Remainder Amount | This variable stores the remainder amount after applying all the discounts. This must be of currency type. |