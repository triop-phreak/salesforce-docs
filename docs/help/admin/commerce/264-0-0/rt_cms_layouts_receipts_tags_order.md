---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0f6a1d1e0cd28faff26f7da40de4b64c473c5afbd355c7b632944e50cb50646
title: Receipt Order Component Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95ff69942d53632b5f67baf5cb090d2332eee3d52738e9b32c2170e6e8ff37b3
description: Understand the print and email tags for the order component of Point of Sale receipts and see the templates they are included in.
products:
  - Commerce
release: "264"
---
# Receipt Order Component Tags

Understand the print and email tags for the order component of Point of Sale receipts and see the templates they are included in.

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
            <td class="slds-cell-wrap" style="vertical-align:top;">Quote ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{quote_id}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Share Payment Link</li>

                <li>Share Quote</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Quote’s creation date in the store’s local time zone</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{quote_creation_date}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Share Quote</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{order_id}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Purchase Order Receipt</li>

                <li>Return To Vendor Transfer</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>Store To Store Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order date</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{order_date}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Purchase Order Receipt</li>

                <li>Return To Vendor Transfer</li>

                <li>Share Quote</li>

                <li>Store To Store Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order time</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_time</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{order_time}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order status</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{order_status}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order total</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_total</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{order_total}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Share Quote</li>

                <li>Share Payment Link (10.1.1)</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order balance</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{order_balance}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Deposit received for order</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{order_paid_deposit}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

                <li>Share Payment Link</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Deposit required for order</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{order_required_deposit}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

                <li>Share Payment Link</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Pickup time of the order</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{pickup_time}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Credit tip total of the transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_tip_total</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{tip_total}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order level fulfillment type (In-Store or Online)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_fulfillment_type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order level sub-fulfillment type (Ship to Store, Ship to Home, etc)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_sub_fulfillment_type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Finance terms of order</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_finance_terms</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{finance_terms}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Finance tender code of order</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_finance_tender_code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Finance tender description of order</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_finance_tender_desc</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Notes at order level</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_notes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{OrderLevelNotes}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order amount refunded to customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_change_back_to_customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total amount or value of the order, including all items, taxes, and fees</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_total</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Status update regarding the payment status of the order, such as "Payment received" or
              "Payment pending"</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_payment_status_message</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Pending or outstanding amount that needs to be paid for the order, if any</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_pending_amount</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Time of the order or transaction, including seconds</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_time_with_seconds</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Payments applied to the order, including payment methods, amounts, and
              statuses</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_payments_applied_list</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Subtitle or additional information displayed on the header of the order
              receipt</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_receipt_header_subtitle</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Main title or heading displayed on the header of the order receipt</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_receipt_header_title</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Email address associated with the order</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_email_address</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
        </tbody>
      </table>