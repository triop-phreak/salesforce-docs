---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8d51f9f9a83405df378caf8b3b006b0ece7d09ffc271f1bb8347ca8c494acaa
title: Receipt Transaction Component Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_transaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_transaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0b58b02a916d1c4f8a171b18b5de8ab9242c82ea953dda211f7d5b65c353405
description: Understand the print and email tags for the transaction component of Point of Sale receipts and see the templates they are included in.
products:
  - Commerce
release: "264"
---
# Receipt Transaction Component Tags

Understand the print and email tags for the transaction component of Point of Sale receipts and see the templates they are included in.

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
          <td class="slds-cell-wrap" style="vertical-align:top;">Transaction date</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>{transaction_date}</p>
            <p style="margin-bottom:0;">Must be configured between {transaction_template_placeholder_start} and
              {transaction_template_placeholder_e nd}.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Transaction discount reason code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>{transaction_discount_reason_code}</p>
            <p style="margin-bottom:0;">Must be configured between {transaction_template_placeholder_start} and
              {transaction_template_placeholder_e nd}.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Print Receipt</li>

              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Transaction discount reason name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>{transaction_discount_reason_name}</p>
            <p style="margin-bottom:0;">Must be configured between {transaction_template_placeholder_start} and
              {transaction_template_placeholder_e nd}.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Print Receipt</li>

              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Transaction discount currency sign</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>{transaction_discount_sign}</p>
            <p style="margin-bottom:0;">Must be configured between {transaction_template_placeholder_start} and
              {transaction_template_placeholder_e nd}.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Print Receipt</li>

              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Transaction discount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_transaction_discount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>{transaction_discount}</p>
            <p style="margin-bottom:0;">Must be configured between {transaction_template_placeholder_start} and
              {transaction_template_placeholder_e nd}.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Print Receipt</li>

              <li>Share Quote</li>

              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Transaction number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_transaction_id</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>{transaction_number}</p>
            <p style="margin-bottom:0;">Must be configured between {transaction_template_placeholder_start} and
              {transaction_template_placeholder_e nd}.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Transaction number at order register level</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_register_transaction_number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Transaction receipt ID</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_receipt_id</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>{transaction_receipt_id}</p>
            <p style="margin-bottom:0;">Must be configured between {transaction_template_placeholder_start} and
              {transaction_template_placeholder_e nd}.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Transaction receipt print count</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_print_number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>{transaction_receipt_print_count}</p>
            <p style="margin-bottom:0;">Must be configured between {transaction_template_placeholder_start} and
              {transaction_template_placeholder_e nd}.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Transaction type</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_transaction_type</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>{transaction_type}</p>
            <p style="margin-bottom:0;">Must be configured between {transaction_template_placeholder_start} and
              {transaction_template_placeholder_e nd}.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Number of line items</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_transaction_line_items_count</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{transaction_number_of_line_items}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Print Receipt</li>

              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">The flag denoting the credit card auth details should be shown for each payment
            tender</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_cc_auth_details</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">The total charge for the exchange</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_total_for_exchange</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Type of credit card (e.g., Visa, Master Card)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{card_type}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Auto. Customer Order Confirm</li>

              <li>Customer Order Confirm</li>

              <li>Order Refund Confirm</li>

              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Type of payment (e.g., Cash, Card, Check)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_payment_tender_type</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>{payment_methods}</p>
            <p style="margin-bottom:0;">This tag has to be configured between {multi_tender_placeholder_start} and
              {multi_tender_placeholder_end}. </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Auto. Customer Order Confirm</li>

              <li>Customer Order Confirm</li>

              <li>Order Refund Confirm</li>

              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Payment card information of the transaction</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{payment_card}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Auto. Customer Order Confirm</li>

              <li>Customer Order Confirm</li>

              <li>Order Refund Confirm</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Source of payment (e.g., PayPal)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{payment_source}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Auto. Customer Order Confirm</li>

              <li>Customer Order Confirm</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Subtotal of the transaction</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_subtotal</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{sub_total}</td>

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
          <td class="slds-cell-wrap" style="vertical-align:top;">Net subtotal of the transaction</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_net_subtotal</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{net_sub_total}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Auto. Customer Order Confirm</li>

              <li>Customer Order Confirm</li>

              <li>Order Print Receipt</li>

              <li>Order Refund Confirm</li>

              <li>Share Quote</li>

              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Total discount of the transaction</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_discount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{discount}</td>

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
          <td class="slds-cell-wrap" style="vertical-align:top;">Expiry date and time of the payment link</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_payment_link_expiry_date</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{payment_link_expiry}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Share Payment Link</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Payment link</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{payment_link}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Share Payment Link</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Cash amount given by the customer to store associate before change in the
            transaction</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_cash_tendered_amount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{cash_tendered_amount}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Given cash change amount for the transaction</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_cash_change_amount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{cash_change_amount}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Payment method</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_payment_tender_type</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{payment_method}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Customer Order Confirm</li>

              <li>Order Print Receipt</li>

              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Tendered amount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_payment_amount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{tendered_amount}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Print Receipt</li>

              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">The payment tender name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_payment_tender</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Boolean denoting if the payment tender required signature</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_payment_tender_signature_needed</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Boolean denoting if the payment tender was approved with a PIN</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_payment_tender_approved_with_pin</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Resulting balance of the gift card after a transaction (product level)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_gc_balance</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{gift_card_balance}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Resulting balance of the gift card tender after a sale transaction (tender
            level)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_gc_tender_balance {gift_card_tender_balance}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{gift_card_tender_balance}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">The closing balance</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_closing_balance</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Cash rounding amount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_o_rounding</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{cash_rounding}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Discount currency sign</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{discount_sign}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Auto. Customer Order Confirm</li>

              <li>Customer Order Confirm</li>

              <li>Order Print Receipt</li>

              <li>Order Refund Confirm</li>

              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Cash rounding currency sign</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">{cash_rounding_sign}</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Payment amount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_payment_amount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Gift card balance at product level</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_gc_balance</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Gift card tender balance </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_gc_tender_balance</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Cash tendered amount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_cash_tendered_amount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Cash change amount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_cash_change_amount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Last four digits of the finance account for each specific financing in the
            order</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">- </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>{finance_account}</p>
            <p style="margin-bottom:0;">Must be configured between {finance_placeholder_start} and {finance_placeholder_end}.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Print Receipt</li>

              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Finance amount for each specific financing in the order</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>{finance_amount}</p>
            <p style="margin-bottom:0;">Must be configured between {finance_placeholder_start} and {finance_placeholder_end}.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Print Receipt</li>

              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Finance promotion code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>{finance_promo_code}</p>
            <p style="margin-bottom:0;">Must be configured between {finance_placeholder_start} and {finance_placeholder_end}.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Order Print Receipt</li>

              <li>Transaction Print Receipt</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>