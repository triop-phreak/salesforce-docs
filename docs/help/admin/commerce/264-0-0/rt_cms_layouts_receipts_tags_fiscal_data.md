---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7d9f8ba368c7a26c1a3d5db8d9d65da149d860322be83d90116bef00f543a48
title: Receipt Fiscal Data Component Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_fiscal_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_fiscal_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 302f8eb73f768f0f1f4bb4136f6a7f9ab4488fa5bfa8ea7f392f5d5ef7d8d18b
description: Understand the print and email tags for the fiscal component of Point of Sale receipts and see the templates they are included in.
products:
  - Commerce
release: "264"
---
# Receipt Fiscal Data Component Tags

Understand the print and email tags for the fiscal component of Point of Sale receipts and see the templates they are included in.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Description</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Print Tag</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Email Tag</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Applicable Email Templates</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Label for fiscal reprints</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_duplicateReceiptText</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{duplicata}</p>
              <p style="margin-bottom:0;">Must be configured between {fiscal_print_placeholder_start} and
                {fiscal_print_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Fiscal print label</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_fiscal_label</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{fiscal_print_label}</p>
              <p style="margin-bottom:0;">Must be configured between {fiscal_print_placeholder_start} and
                {fiscal_print_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Fiscal print value</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_fiscal_value</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{fiscal_print_value}</p>
              <p style="margin-bottom:0;">Must be configured between {fiscal_print_placeholder_start} and
                {fiscal_print_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>