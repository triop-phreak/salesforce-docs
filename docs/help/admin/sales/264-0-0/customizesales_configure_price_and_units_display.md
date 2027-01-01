---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e5b07230a560875f1e267140f91e883aa2bdea7db3bcff92e0099c9677985b1
title: Automatically Enter the List Price as the Sales Price on Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/customizesales_configure_price_and_units_display.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.customizesales_configure_price_and_units_display.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 620f456069d5f3b6aca7c775317bdb5240b51de7655adfeb06a68738bf184657
description: Ensure that the price from the associated price book is applied to opportunity products by removing the Sales Price field from the opportunity product layout.
products:
  - Sales Cloud
release: "264"
---
# Automatically Enter the List Price as the Sales Price on Opportunities

Ensure that the price from the associated price book is applied to opportunity products by removing the Sales Price field from the opportunity product layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60688e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60688e75 ">To restrict price and unit editing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60688e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In the Object Manager, use the Quick Find box to find **Opportunity Product**.
2. In the opportunity product layout, remove the Sales Price field. Save your change.