---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dcf0ed1aea5c0ed82e6db1d82fd9d2f5682189d3beb407967287236fbca7ad1
title: Enable Zero Quantity Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/customize_zero_quantity.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.customize_zero_quantity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5693aa4acda29a417e33418aac88c65e2dfb95d7c3e1f1051790dc1de34c617c
description: To let your sales team add order products with quantities of zero, enable zero quantities.
products:
  - Sales Cloud
release: "264"
---
# Enable Zero Quantity Orders

To let your sales team add order products with quantities of zero, enable zero quantities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20057e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20057e72 ">To modify order settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20057e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Order Settings in the Quick Find box, then select **Order Settings**.
2. Make sure that **Enable Orders** is selected.
3. Select **Enable Zero Quantity Orders**.
4. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note

- If Enable Zero Quantity is disabled, your sales team can’t add order products with zero quantities or activate orders that have order products with zero quantities. But your sales team can still view and edit order products that have zero quantities.
- When you contract a quote with a zero-quantity quote line, a subscription with zero quantity is generated. If **Amend** is selected on the contract, the subscription appears on the Visualforce page, but no quote lines appear on the ensuing amendment opportunity. If **Renewal Quoted** is selected on the contract, a renewal opportunity and quote are created, but no quote lines appear.