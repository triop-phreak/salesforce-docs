---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 480dfd8998068249f1a2e4f87a113278d07236530474feddb0c11d787ab0ae59
title: Receipt Refund Summary Component Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_refund_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_refund_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd66209595182fef07b9f9b58896d351ce0b06ed52a43ef6206d9469d6b3dd82
description: Understand the print and email tags for the refund summary component of Point of Sale receipts and see the templates they are included in.
products:
  - Commerce
release: "264"
---
# Receipt Refund Summary Component Tags

Understand the print and email tags for the refund summary component of Point of Sale receipts and see the templates they are included in.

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
          <td class="slds-cell-wrap" style="vertical-align:top;">Start of the refund summary</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{refund_summary_start}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Refund Confirm</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Total refund amount of the transaction</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{refund_amount}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Refund Confirm</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Refund total discount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{refund_discount}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Refund Confirm</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Refund subtotal</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{refund_sub_total}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Refund Confirm</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Refund tax total</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{refund_tax_total}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Refund Confirm</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Refunded amount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{refunded_amount}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Refund Confirm</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Refund transaction discount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{refund_transaction_discount}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Refund Confirm</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Refund total</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{refund_order_total}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Refund Confirm</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Refund method of the transaction</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{refund_methods}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Refund Confirm</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">End of the refund summary</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{refund_summary_end}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Refund Confirm</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>