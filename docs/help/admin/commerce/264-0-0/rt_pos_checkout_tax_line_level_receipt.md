---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f822863ccacdc9c6e64314c7ecaf96bdeb89c461333de87b3aa5cf1bddcf8e83
title: Configure Line-Level Tax Display on Point of Sale Receipts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_checkout_tax_line_level_receipt.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_tax_line_level_receipt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e5ad293241709cd11e15966eb0e3de174216e2fbe10fdb0c8e214c39931625c
description: Display itemized taxes and regional fees directly beneath individual products on receipts. Configure which tax codes appear as line items to keep receipts clean and relevant.
products:
  - Commerce
release: "264"
---
# Configure Line-Level Tax Display on Point of Sale Receipts

Display itemized taxes and regional fees directly beneath individual products on receipts. Configure which tax codes appear as line items to keep receipts clean and relevant.

1. In the Point of Sale CMS, go to **Store Management** | **Store Settings** | **Tax**.
2. In **Eligible tax names for line-level receipt display**, enter the `taxName` values that should appear as line items, separated by commas.
    
    Use the `taxName` value, not `taxClass` or `taxCode`. Check your tlog output to confirm the correct value, for example:
    
    ```
    "taxClass": "Environmental Waste Recycling",
    "taxCode": "Electronic Waste Recycling Fee",
    "taxAmount": 6.75,
    "perUnitTaxAmount": 6.75,
    "highPrecisionTaxAmount": 6.75,
    "taxName": "Environmental Waste Recycling Fee",
    ```
3. Save your changes.
4. Configure your receipt layouts to include the line-level tax tags.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225511e99">Receipt Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225511e102">Tags</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Receipt Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d225511e99 ">Print Receipt</td>

                <td data-label="Tags" class="slds-cell-wrap" style="vertical-align:top;" headers="d225511e102 ">
                  <p><code>:ps_p_tax_breakout_name</code></p>
                  <p style="margin-bottom:0;"><code>:ps_p_tax_breakout_amount</code></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Receipt Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d225511e99 ">Email Receipt</td>

                <td data-label="Tags" class="slds-cell-wrap" style="vertical-align:top;" headers="d225511e102 ">
                  <p><code>{product_tax_breakup_placeholder_start}</code></p>
                  <p><code>{product_tax_breakup_name}</code></p>
                  <p><code>{product_tax_breakup_amount}</code></p>
                  <p style="margin-bottom:0;"><code>{product_tax_breakup_placeholder_end}</code></p>
                </td>

              </tr>
            </tbody>
          </table>
    
    See [Tax Receipt Tags](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_tax.htm&release=264.0.0&type=5 "Understand the print and email tags for the tax component of Point of Sale receipts and see the templates they are included in.").

Receipts display itemized taxes and fees beneath products when the product's `taxName` value matches a configured tax name.