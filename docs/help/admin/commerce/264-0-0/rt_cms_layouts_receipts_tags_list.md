---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 562c44eb6a4ad4675305a25ea78641fc25112dba2a28449985129a4d9bd7d6f1
title: Comprehensive Print Tags List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 991479ba78cb238b9ea6c667ccdac5f98d1a082e00e20c494238faa34934f524
description: Show dynamic data in your layouts by using Point of Sale print tags as placeholders. Each tag includes its description, location, receipt components, group list, and data mapping. Grouped lists output multiple data points for each tag.
products:
  - Commerce
release: "264"
---
# Comprehensive Print Tags List

Show dynamic data in your layouts by using Point of Sale print tags as placeholders. Each tag includes its description, location, receipt components, group list, and data mapping. Grouped lists output multiple data points for each tag.

For configuration instructions, see [Configuring Point of Sale Tags](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_print.htm&release=264.0.0&type=5 "Print tags are placeholder strings that dynamically display data in Point of Sale layouts. Add print tags to native or HTML text overlays to display information such as order totals, customer names, or store details. You can also use print tags in certain app-level settings.").

Table column reference:

- Receipt Components: Use specific tags only in designated receipt sections. For example, apply :ps\_vat\_tax\_name only in the VAT Breakdown Row, not in Products. To see where you can apply each tag, refer to the Receipt Component column.
- Group List: Grouped lists print multiple data points for each tag. When printing rows of data, don't mix grouped and non-grouped lists. Add only tags from the same group to the same row. To see which tags belong to the same group, refer to the Group List column.
- POS Data Mapping: POS searches sequentially until the system finds a value to populate the tag. "Provided by POS" means that the POS provides the receipt values, not the transaction data from Point of Sale.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Point of Sale Tag</p>
            <p>/</p>
            <p style="margin-bottom:0;">CMS Location</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Description </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Receipt Component(s)</p>
            <p>/</p>
            <p style="margin-bottom:0;">Group List</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">POS Data Mapping</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">BOPIS Orders (Store Associate App)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_store_fulfill_order_ready_count</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">BOPIS store fulfill orders that are ready to ship</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_store_fulfill_order_to_pack_count</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">BOPIS store fulfill orders that are to be packed</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_store_fulfilled_order_count</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">BOPIS store fulfilled orders history</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_store_cancelled_order_count</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">BOPIS store orders that are cancelled/damaged</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_store_pickedup_order_count</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">BOPIS store picked up orders history</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_store_pickup_order_to_pack_count</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">BOPIS store pickup orders that are yet to be packed</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_store_pickup_order_ready_count</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">BOPIS store pickup orders that are ready for pickup</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Orders</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_change_back_to_customer</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Change due back to customer</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Current order ID; also applicable for <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_electronic_contracts.htm&amp;release=264.0.0&amp;type=5" title="The POS app provides an option to ask customers to sign an electronic contract within the app when they place a layaway order or add finance as a tender. Once the contract is signed, the app generates the PDF of those documents which can be printed from the app."><u>Electronic
                Contracts</u></a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].orderId</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_total</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Current order total; also applicable for <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_electronic_contracts.htm&amp;release=264.0.0&amp;type=5" title="The POS app provides an option to ask customers to sign an electronic contract within the app when they place a layaway order or add finance as a tender. Once the contract is signed, the app generates the PDF of those documents which can be printed from the app."><u>Electronic
                Contracts</u></a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_payment_link_expiry_date</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Indicates the expiry date of a payment link</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_major_version</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Major version</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_payment_status_message</p>
            <p>/</p>
            <p style="margin-bottom:0;">Pending Payment Layout</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Order payment status message</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_pending_amount</p>
            <p>/</p>
            <p style="margin-bottom:0;">Pending Payment Layout</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Order pending amount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_time</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Order time with hh:mm precision</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].transactionTimeStamp</p>
            <p style="margin-bottom:0;">IF NO VALUE: Current Time</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_time_with_seconds</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Order time with hh:mm:ss precision</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].transactionTimeStamp</p>
            <p>Formatted with seconds</p>
            <p style="margin-bottom:0;">IF NO VALUE: Current Time</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_payments_applied_list</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Payments applied list</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_print_number</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Print number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].receiptPrintCount</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_receipt_header_subtitle</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Receipt header subtitle</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_receipt_header_title</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Receipt header title</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_register_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Register number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].storeAttribution.storeRegisterId</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_register_transaction_number</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Register transaction number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].storeAttribution.transactionId</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_tax_exempt_card_number</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Tax excempt card number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].taxExemptions[].cardNumber</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_tax_exempt_customer</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Tax except customer</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].taxExemptions[].customerName</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_tax_exempt_notes</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Tax exempt notes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].taxExemptions[].notes</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_transaction_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Transaction ID</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].transactionId</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">PDP</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_product_rating_count</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Number of reviews for a product</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">POS Store</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_store_addressline1</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Address line 1 of the current logged in store of POS app</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>1) transactions[].store.addressLine1</p>
            <p>2) transactions[].store.AddressLine1</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_store_addressline2</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Address line 2 of the current logged in store of POS app</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>1) <em>If Japanese Address</em>a) transactions[].store.addressLine1</p>
            <p>b) transactions[].store.AddressLine1</p>
            <p>2) <em>Otherwise</em>a) transactions[].store.city +</p>
            <p>transactions[].store.state +</p>
            <p>transactions[].store.postalCode +</p>
            <p>transactions[].store.countryCode</p>
            <p>b) transactions[].store.City +</p>
            <p>transactions[].store.State +</p>
            <p>transactions[].store.PostalCode +</p>
            <p>transactions[].store.CountryCode</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_current_time</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Current time stamp in "MM/dd/yyy HH:mm a" format</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].transactionTimeStamp</p>
            <p style="margin-bottom:0;">IF NO VALUE: Current Date</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_financing_apr</p>
            <p>/</p>
            <p style="margin-bottom:0;">Finance Terms and Conditions</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Retrieves the APR value from <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony.htm&amp;release=264.0.0&amp;type=5" title="The POS app, in combination with an Adyen terminal, supports the recognition of Synchrony cards and enables financing transactions. During checkout, when a customer chooses to pay with their Synchrony PLCC and the card is presented, the store associate can process the payment. If the order total meets a set threshold, the store associate can offer financing, which requires the customer to sign an electronic disclosure and financing contract. The threshold, electronic disclosure, and financing contract terms are customizable in the CMS."><u>Synchrony</u></a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">N/A</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_financing_terms_and_conditions</p>
            <p>/</p>
            <p style="margin-bottom:0;">Finance Terms and Conditions</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Populates the terms and conditions from the <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony.htm&amp;release=264.0.0&amp;type=5" title="The POS app, in combination with an Adyen terminal, supports the recognition of Synchrony cards and enables financing transactions. During checkout, when a customer chooses to pay with their Synchrony PLCC and the card is presented, the store associate can process the payment. If the order total meets a set threshold, the store associate can offer financing, which requires the customer to sign an electronic disclosure and financing contract. The threshold, electronic disclosure, and financing contract terms are customizable in the CMS."><u>Synchrony</u></a>.
            This enables merchants to manage the T&amp;Cs text with the promo PS tag in the "Finance
            Terms and Conditions" field within the card acquisition settings. In the "Finance Terms and
            Conditions" layout, merchants only need to include the PS tag. When rendered, this tag will
            display the full T&amp;Cs with the correct promo value for each transaction.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">N/A</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_store_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Name of the current logged in store of POS app</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>1) transactions[].store.name</p>
            <p>2) transactions[].store.Name</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_current_timestamp</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Current timestamp, applicable only to the Order receipt</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Current Date</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_current_timestamp_with_seconds</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Current timestamp with hh:mm:ss precision, applicable only to the Order receipt </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Current Date</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_finance_tender_code</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Finance tender code, applicable only to the Order receipt and <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_electronic_contracts.htm&amp;release=264.0.0&amp;type=5" title="The POS app provides an option to ask customers to sign an electronic contract within the app when they place a layaway order or add finance as a tender. Once the contract is signed, the app generates the PDF of those documents which can be printed from the app."><u>Electronic
                Contracts</u></a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_finance_tender_desc</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Finance tender description, applicable only to the Order receipt and <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_electronic_contracts.htm&amp;release=264.0.0&amp;type=5" title="The POS app provides an option to ask customers to sign an electronic contract within the app when they place a layaway order or add finance as a tender. Once the contract is signed, the app generates the PDF of those documents which can be printed from the app."><u>Electronic
                Contracts</u></a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_finance_terms</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Finance tender description, applicable only to the Order receipt and <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_electronic_contracts.htm&amp;release=264.0.0&amp;type=5" title="The POS app provides an option to ask customers to sign an electronic contract within the app when they place a layaway order or add finance as a tender. Once the contract is signed, the app generates the PDF of those documents which can be printed from the app."><u>Electronic
                Contracts</u></a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_transaction_line_items_count</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Number of line items, applicable only to the Order receipt</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].numberOfLineItems</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_customer_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Order customer ID, applicable only to the Order receipt and <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_electronic_contracts.htm&amp;release=264.0.0&amp;type=5" title="The POS app provides an option to ask customers to sign an electronic contract within the app when they place a layaway order or add finance as a tender. Once the contract is signed, the app generates the PDF of those documents which can be printed from the app."><u>Electronic
                Contracts</u></a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_build_num</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">POS app build number, applicable only to the Order receipt</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_build_version</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">POS app version, applicable only to the Order receipt</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_notes</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Print the order level notes, applicable only to the Order receipt</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].notesList[].noteText</p>
            <p style="margin-bottom:0;">IF NO VALUE: "No notes" localized is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_receipt_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Receipt ID, applicable only to the Order receipt</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].receiptId</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_tax_exempt_receipt_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">The tax-exempt receipt name.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].taxExemptions[].printTaxName</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_tax_exempt_amount</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">The tax exempt amount.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].summary.netSummary.taxExemption</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_vat_tax_amount</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Total tax amount for all VAT rates, applicable only to the Order receipt</p>
            <p style="margin-bottom:0;">Note: This requires VAT rates.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / Order Level - VAT Breakdown Group</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>1) transactions[].vatRates[].taxAmount (summation)</p>
            <p>2) transactions[].vat</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_shipping_addressline1</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Address line 1 of transaction shipping address</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].shippingAddress.addressLine1 +</p>
            <p>transactions[].shippingAddress.addressLine2</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_shipping_addressline2</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Address line 2 of transaction shipping address</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].shippingAddress.city +</p>
            <p>transactions[].shippingAddress.postalCode</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_shipping_addressline3</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Address line 3 of transaction shipping address</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].shippingAddress.addressLine3 +</p>
            <p>transactions[].shippingAddress.state +</p>
            <p>transactions[].shippingAddress.countryCode</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_shipping_city</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">City of transaction shipping address</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].shippingAddress.city</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_shipping_country_code</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Country code of transaction shipping address</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].shippingAddress.countryCode</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_merchant_country_code</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Country code of store </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_shipping_customer_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer name of transaction shipping address</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].shippingAddress.firstName +</p>
            <p>transactions[].shippingAddress.lastName</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_shipping_phone</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Phone of transaction shipping address</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].shippingAddress.phone</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_shipping_state</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">State of transaction shipping address</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].shippingAddress.state</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_shipping_zip</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Zip code of transaction shipping address</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].shippingAddress.postalCode</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_vat_tax_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">VAT ID</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].vatRates[0].corporateTaxId</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_vat_tax_percent</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Tax percentage of the first VAT rate (applicable only to the Order receipt)</p>
            <p style="margin-bottom:0;">Note: This requires VAT rates.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].vatRates[0].taxRate</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_vat_tax_rate</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Tax percentage for all VAT rates (applicable only to the Order receipt)</p>
            <p style="margin-bottom:0;">Note: This requires VAT rates.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Any / No</p>
            <p style="margin-bottom:0;">Note: &gt;= 9.4.1 app build </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].vatRates[].taxRate</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_store_phone_number</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Phone number of the current logged in store of POS app</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>a) transactions[].store.mainPhone</p>
            <p>b) transactions[].store.MainPhone</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_platform</p>
            <p>/</p>
            <p style="margin-bottom:0;">Product Feed</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Platform to be used in a product's CYU web URL</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "iOS" printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_store_register_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Register ID of the register from which the order was placed from</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_remaining_store_credit</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Remaining amount after customer applies profile's credit</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_total_store_credit</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Store credit amount available in customer's profile</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS.</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_store_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Store ID</p>
            <p style="margin-bottom:0;">Note: This tag can be used to pre-populate the store ID on a customer signup layout. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_customer_info_sales.htm&amp;release=264.0.0&amp;type=5" title="Configure a layout to show customer information such as name, email address, address, and other details to show associates in the Point of Sale (POS) app during a sale."><u>Learn More</u></a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].store.storeId</p>
            <p style="margin-bottom:0;">If data is not found, provided by POS</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_todays_date</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Current date in "MMMM dd, yyy" format</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Current date is printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Receipt</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_activation_code</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Activation code is generated from the <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_activation_code.htm&amp;language=en_US" target="_blank"><u>Generate Activation
                Code SPI</u></a> and printed on receipts for shoppers to activate digital
            purchases.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_attributed_associates</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts (Sales)</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Displays all associates' IDs who are attributed to any product at the order level. Each
            associate is listed only once, even if they are attributed to multiple products.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].productList[].salesAssociateAttribution[].storeAssociateId + concatenated +
              joined</p>
            <p style="margin-bottom:0;">If no value, nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_attributed_associates_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts (Sales)</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Displays all associates' names who are attributed to any product at the order level.
            Each associate is listed only once, even if they are attributed to multiple products.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].productList[].salesAssociateAttribution[].storeAssociateName + concatenated
              + joined</p>
            <p style="margin-bottom:0;">If no value, nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_payment_tender_signature_needed</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Boolean denoting if the payment tender required signature</p>
            <p>Note: Must be used with "=IF" <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_receipt_create.htm&amp;release=264.0.0&amp;type=5" title="Set up custom Point of Sale receipt layouts by configuring store-level print receipts and using templates for order returns. Learn to disable receipts and revert to layouts from Modern POS 7.16.5 and earlier, ensuring consistent and tailored customer experiences."><u>function</u></a> to display text</p>
            <p style="margin-bottom:0;"><em>=IF(::ps_payment_tender_signature_needed,TrueText,FalseText)</em></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Payment Tenders / No</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].tenders[].receiptLines[].signatureNeeded</p>
            <p><em>Returns</em>transactions[].refundPaymentDetails[].receiptLines[].signatureNeeded</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_payment_tender_approved_with_pin</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Boolean denoting if the payment tender was approved with a PIN</p>
            <p>Note: Must be used with "=IF" <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_receipt_create.htm&amp;release=264.0.0&amp;type=5" title="Set up custom Point of Sale receipt layouts by configuring store-level print receipts and using templates for order returns. Learn to disable receipts and revert to layouts from Modern POS 7.16.5 and earlier, ensuring consistent and tailored customer experiences."><u>function</u></a> to display text</p>
            <p style="margin-bottom:0;"><em>=IF(::ps_payment_tender_signature_needed,TrueText,FalseText)</em></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Payment Tenders / No</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].tenders[].receiptLines[].approvedWithPin</p>
            <p><em>Returns</em>transactions[].refundPaymentDetails[].receiptLines[].approvedWithPin</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_employee_email</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Employee email for employee purchases, returns, and exchanges</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].employee.email</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_employee_first_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Employee first name for employee purchases, returns, and exchanges</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].employee.firstName</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_employee_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Employee ID for employee purchases, returns, and exchanges</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].employee.employeeId</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_employee_last_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Employee last name for employee purchases, returns, and exchanges</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].employee.lastName</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_notes</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Item level notes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].notesList[].noteText</p>
            <p><em>Returns</em>transactions[].returnProductList[].notesList[].noteText</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_product_attributed_associate</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts (Sales)</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Displays a maximum of 13 attributed associates' IDs to the specific line item</p>
            <p style="margin-bottom:0;">Note: If attribution is not explicitly set, this tag's value will default to the logged in
              associate.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].productList[].salesAssociateAttribution[].storeAssociateId + joined</p>
            <p style="margin-bottom:0;">If no value, nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_product_attributed_associate_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts (Sales)</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Displays a maximum of 13 attributed associates' names to the specific line item</p>
            <p style="margin-bottom:0;">Note: If attribution is not explicitly set, this tag's value will not populate.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].productList[].salesAssociateAttribution[].storeAssociateName + joined</p>
            <p style="margin-bottom:0;">If no value, nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_shipping_method_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Item shipping method name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].deliveryGroups[].shippingMethod.name</p>
            <p><em>Returns</em>transactions[].returnProductList[].deliveryGroups[].shippingMethod.name</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_shipping_method_ETA</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Item shipping ETA</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].deliveryGroups[].shippingMethod.deliveryEstimate</p>
            <p><em>Returns</em>transactions[].returnProductList[].deliveryGroups[].shippingMethod.deliveryEstimate</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_shipping_phone</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Displays shipping address phone number at item level</p>
            <p style="margin-bottom:0;">Note: Will not print registry details</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.10.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_shipping_customer_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Displays shipping address customer name at item level</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.10.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_shipping_addr_line1</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Displays shipping address line 1 at item level</p>
            <p style="margin-bottom:0;">Note: Will not print registry details</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.10.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_shipping_addr_line2</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Displays shipping address line 2 at item level</p>
            <p style="margin-bottom:0;">Note: Will not print registry details</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.10.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_shipping_addr_line3</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Displays shipping address line 3 at item level</p>
            <p style="margin-bottom:0;">Note: Will not print registry details</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.10.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_shipping_city</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Displays shipping address city at item level</p>
            <p style="margin-bottom:0;">Note: Will not print registry details</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.10.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_shipping_zip</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Displays shipping address zipcode at item level</p>
            <p style="margin-bottom:0;">Note: Will not print registry details</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.10.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_shipping_state</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Displays shipping address state at item level</p>
            <p style="margin-bottom:0;">Note: Will not print registry details</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.10.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_shipping_country_code</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Displays shipping address country code at item level</p>
            <p style="margin-bottom:0;">Note: Will not print registry details</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.10.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_closing_balance</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Closing balance</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].loyaltyInfo.pointsClosingBalance</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_tip_total</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Credit tip total</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].tenders[].tip (summation)</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_subtotal</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Order subtotal</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Summary / No</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". Will be required in Summary if
              "Is VAT Included In Subtotal" is required</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>1) StoreConfig VAT enabled &amp; Receipt component "VAT Breakdown" setting is
                disabled</em>transactions[].summary.netSummary.subTotal -</p>
            <p>transactions[].summary.netSummary.valueAddedTax +</p>
            <p>transactions[].summary.netSummary.discount +</p>
            <p>transactions[].summary.netSummary.transactionDiscountAmount</p>
            <p><em>2) Otherwise</em>transactions[].summary.netSummary.subTotal</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_cc_auth_details</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Flag denoting the credit card auth details should be shown for each payment tender</p>
            <p style="margin-bottom:0;">Note: Add on a single row as the display name will be on the left side of the receipt and
              the value will be on the right side.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Payment Tenders / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].tenders[].receiptLines[]</p>
            <p><em>Returns</em>transactions[].refundPaymentDetails[].receiptLines[]</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_discount</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Order discount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].summary.netSummary.discount</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_fulfillment_type</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Order level fulfillment type (In-Store or Online)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].productList[].fulfillmentType</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_sub_fulfillment_type</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Order level sub-fulfillment type (Ship to Store, Ship to Home, etc)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].productList[].fulfillmentSubType</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_net_subtotal</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Order net subtotal</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].summary.netSummary.netSubTotal</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_tax_amount</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Order tax amount, used for both VAT tax amount and tax amount when there are no
              breakouts.</p>
            <p style="margin-bottom:0;">Note: The store settings, "Value Added Tax Enabled" and "Is VAT Included In Subtotal" must
              be enabled.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Summary / Order Level - Tax Group</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>1) StoreConfig VAT enabled with transactions[].vatRates[]
                data</em>transactions[].vatRates[].taxAmount</p>
            <p><em>2) StoreConfig VAT enabled</em>a) transactions[].summary.netSummary.vat</p>
            <p>b) transactions[].summary.netSummary.valueAddedTax</p>
            <p><em>3) Otherwise</em>a) transactions[].summary.netSummary.tax</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_tax_description</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Order tax description</p>
            <p style="margin-bottom:0;">Note: The store settings, "Value Added Tax Enabled" and "Is VAT Included In Subtotal" must
              be enabled.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Summary / Order Level - Tax Group</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].vatRates[].taxDescription</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_tax_breakout_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Tax breakout name, requires breakouts</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Summary / Order Level - Tax Group</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>1) transactions[].taxRates[].printTaxName</p>
            <p>2) transactions[].taxRates[].displayName</p>
            <p>3) transactions[].taxRates[]."\(taxType) - \(taxRate)%"</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_tax_breakout_amount</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Tax breakout amount, requires breakouts</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Summary / Order Level - Tax Group</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].taxRates[].taxAmount</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_tax_breakout_description</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Tax breakout description, requires breakouts</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Summary / Order Level - Tax Group</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].taxRates[].taxDescription</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_tax_exemption</p>
            <p>/</p>
            <p style="margin-bottom:0;">Emailed Receipts Only</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Order tax exemption amount</p>
            <p style="margin-bottom:0;">Note: This tag is to be only used for emailed receipts.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Not supported</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_tax_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Order tax name</p>
            <p style="margin-bottom:0;">Note: The store settings, "Value Added Tax Enabled" and "Is VAT Included In Subtotal" must
              be enabled.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Summary / Order Level - Tax Group</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].vatRates[].printTaxName</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_total</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Order total</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].summary.netSummary.total</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_order_email_address</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Email address linked to order </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_transaction_discount</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Transaction discount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].summary.netSummary.transactionDiscountAmount</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_item_shipping_discount_text</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Item-level shipping discount text as shown in order details on POS UI.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><strong><em>Sale</em></strong></p>
            <p>transactions[].deliveryGroups[].shippingMethod.itemLevelCharges[].discountText</p>
            <p style="margin-bottom:0;">IF
              NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_shipping_charges</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">The order shipping charges.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].summary.netSummary.shippingCharges</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_totaldiscount</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Sum of all item-level, transaction-level, and promotion-driven discounts on an
            order.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">transactions[].summary.netSummary.totalDiscount</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_rounding</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">The order rounding amount.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].summary.netSummary.roundingAmount</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">:ps_p_netprice_multiqty</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product net price for multiple units of the same SKU.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">transactions[].productList[].totalNetPrice</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_vatrate</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">VAT rate</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_vat_amount</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">The order VAT tax amount.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Any / No</p>
            <p style="margin-bottom:0;">Note: Available in 8.10.1 </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].summary.netSummary.valueAddedTax</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_payment_amount</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Payment tender amount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Payment Tenders / No</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". Must be in Payment Tenders if
              "Receipt Line Keys" are required.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].tenders[].amountAuthorized</p>
            <p><em>Returns</em>transactions[].refundPaymentDetails[].refundedAmount</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_payment_tender</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Payment tender type with last four digits if using card</p>
            <p style="margin-bottom:0;">(e.g., Gift Card #-0914)</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Payment Tenders / Order Level - Tender Group</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". Must be in Payment Tenders if
              "Receipt Line Keys" are required.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em><u>Credit Card</u></em></p>
            <p><em>Sale/Exchange</em>transactions[].tenders[].cardNumber</p>
            <p><em>Returns</em>transactions[].refundPaymentDetails[].cardNumber</p>
            <p><em><u>Finance or
                  Misc</u></em><em>Sale/Exchange</em>transactions[].tenders[].accountNumber</p>
            <p><em>Returns</em>transactions[].refundPaymentDetails[].accountNumber</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_points_earned</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Points earned</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].loyaltyInfo.transactions[].pointsEarned</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_post_vat_total</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Post-VAT subtotal sequentially printed.</p>
            <p style="margin-bottom:0;">Note: This requires VAT rates.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>VAT Breakdown Row / Order Level - VAT Breakdown Group</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].vatRates[].total</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_pre_vat_subtotal</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Pre-VAT subtotal sequentially printed.</p>
            <p style="margin-bottom:0;">Note: This requires VAT rates.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>VAT Breakdown Row / Order Level - VAT Breakdown Group</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].vatRates[].subTotal</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_additional_charges</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product additional charges</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].additionalCharges[].display +</p>
            <p>transactions[].productList[].additionalCharges[].value</p>
            <p><em>Returns</em>transactions[].returnProductList[].additionalCharges[].display +</p>
            <p>transactions[].returnProductList[].additionalCharges[].value</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_discount_amount</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product discount amount</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / Product Level - Discount Group</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].productPriceAdjustments[].adjustment</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_discount_percentage</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product discount percentage</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].productPriceAdjustments[].discountValue</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_discount_title</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product discount title</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / Product Level - Discount Group</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>1) transactions[].productPriceAdjustments[].description</p>
            <p>2) transactions[].productPriceAdjustments[].priceAdjustmentType (POS-provided localized
              string)</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_form</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Displays the product form fields and entered values </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_fulfillment_prefix</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product fulfillment prefix</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].fulfillmentType</p>
            <p><em>Returns</em>transactions[].returnProductList[].fulfillmentType</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_gtin_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product GTIN ID; if not available, will default to the product ID</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em><u>Has
                  variantGroupId</u></em><em>Sale/Exchange</em>transactions[].productList[].variantGroupId</p>
            <p>Returns</p>
            <p>transactions[].returnProductList[].variantGroupId</p>
            <p><em><u>Does not have
                  variantGroupId</u></em><em>Sale/Exchange</em>transactions[].productList[].productId</p>
            <p><em>Returns</em>transactions[].returnProductList[].productId</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">URL Deep Link, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product ID; can be used to substitute the selected product's ID query parameter of a URL
              deep link on PDP</p>
            <p style="margin-bottom:0;">Note: Only valid on PDP layout and Receipts </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].productId</p>
            <p><em>Returns</em>transactions[].returnProductList[].productId</p>
            <p><em>URL Deep Link </em></p>
            <p>URL deep link configured on PDP. productId of the product displayed on PDP</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_fulfillment_type</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product level fulfillment type (In-Store or Online)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].fulfillmentType</p>
            <p><em>Returns</em>transactions[].returnProductList[].fulfillmentType</p>
            <p style="margin-bottom:0;">IF NO VALUE:"None" localized is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_sub_fulfillment_type</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product level subfulfillment type (Ship to Store, Ship to Home, etc.)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].fulfillmentSubType</p>
            <p><em>Returns</em>transactions[].returnProductList[].fulfillmentSubType</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_price</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product price</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].price</p>
            <p><em>Returns</em>transactions[].returnProductList[].price</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_price_with_tax_indicator</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product subtotal price with tax indicator </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Will display the product price * product quantity, and will add the tax indicator only
              if:</p>
            <ul>
              <li>App config <code>"ProductTaxIndicator"</code> flag is <code>TRUE</code></li>

              <li>product is <code>TAXABLE</code></li>

            </ul>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_qty</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product quantity</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].quantity</p>
            <p><em>Returns</em>transactions[].returnProductList[].quantity</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_qty_and_price</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product quantity and unit price</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>"transactions[].productList[].quantity @
              transactions[].productList[].price"</p>
            <p><em>Returns</em>"transactions[].returnProductList[].quantity @
              transactions[].returnProductList[].price"</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0 @" with 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_serial_num</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product serial number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].serialNumber</p>
            <p><em>Returns</em>transactions[].returnProductList[].serialNumber</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_service_text</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product service text</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].subProducts[].cyoDetails.payload.alteration.tokenNumber
              +</p>
            <p>transactions[].productList[].subProducts[].cyoDetails.payload.alteration.readyDate (first
              10 letters)</p>
            <p><em>Returns</em>transactions[].returnProductList[].subProducts[].cyoDetails.payload.alteration.tokenNumber
              +</p>
            <p>transactions[].returnProductList[].subProducts[].cyoDetails.payload.alteration.readyDate
              (first 10 letters)</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_sku_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product SKU ID; if not available, will default to the product ID</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em><u>Has SKU</u></em><em>Sale/Exchange</em>transactions[].productList[].sku</p>
            <p><em>Returns</em>transactions[].returnProductList[].sku</p>
            <p><em><u>Otherwise</u></em><em>Sale/Exchange</em>transactions[].tenders[].productId</p>
            <p><em>Returns</em>transactions[].returnProductList[].productId</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_title</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product title/name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>1) transactions[].productList[].Title</p>
            <p>2) transactions[].productList[].title</p>
            <p>3) transactions[].productList[].name</p>
            <p><em>Returns</em>1) transactions[].returnProductList[].Title</p>
            <p>2) transactions[].returnProductList[].title</p>
            <p>3) transactions[].returnProductList[].name</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_variant_group_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product variant group ID; if not available, will default to the product ID</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em><u>Has Variant Group
                  Id</u></em><em>Sale/Exchange</em>transactions[].productList[].variantGroupId</p>
            <p><em>Returns</em>transactions[].returnProductList[].variantGroupId</p>
            <p><em><u>Otherwise</u></em><em>Sale/Exchange</em>transactions[].tenders[].productId</p>
            <p><em>Returns</em>transactions[].returnProductList[].productId</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_vat_tax_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product VAT tax name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].vatRates[0].taxName</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_return_reason</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Return reason for the product</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Returns Only</em>transactions[].returnProductList[].reasons[].reasonText</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_sub_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Sub-product ID</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / Sub-product Group</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].subProducts[].cyoDetails.payload.products[].code</p>
            <p><em>Returns</em>transactions[].returnProductList[].subProducts[].cyoDetails.payload.products[].code</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_sub_price</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Sub-product price</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / Sub-product Group</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].subProducts[].cyoDetails.payload.products[].price</p>
            <p><em>Returns</em>transactions[].returnProductList[].subProducts[].cyoDetails.payload.products[].price</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_sub_qty</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Sub-product quantity</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / Sub-product Group</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data. </p>
            <p style="margin-bottom:0;">Provided by POS. Always "1".</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_sub_title</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Sub-product title/name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / Sub-product Group</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].subProducts[].cyoDetails.-payload.products[].description</p>
            <p><em>Returns</em>transactions[].returnProductList[].subProducts[].cyoDetails.payload.products[].description</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_vat_lineitem_tax_amount</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>VAT rate tax amount sequentially printed.</p>
            <p style="margin-bottom:0;">Note: This requires VAT rates.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>VAT Breakdown Row / Order Level - VAT Breakdown Group</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].vatRates[].taxAmount</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_total_for_exchange</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Total charge for the exchange</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].summary.netSummary.amountToBeCharged</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_transaction_type</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Type of transaction (SALE, RETURN, EXCHANGE)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].transactionType</p>
            <p style="margin-bottom:0;">IF NO VALUE: "SALE" localized is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_vat_tax_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>VAT rate tax name sequentially printed.</p>
            <p style="margin-bottom:0;">Note: This requires VAT rates.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>VAT Breakdown Row / Order Level - VAT Breakdown Group</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].vatRates[].printTaxName</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_vat_total</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">VAT total</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>VAT Breakdown Row / No</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].vatRates[].total (summation)</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_vat_total_pre_tax_subtotal</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">VAT total with a pre-tax subtotal</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>VAT Breakdown Row / No</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].vatRates[].subTotal (summation)</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_fiscal_label</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Fiscal label. </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Fiscal / Fiscal group (Fiscal QR code will be printed automatically)</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Auditor Receipt</em>transactions[].printData[].label</p>
            <p><em>Otherwise</em>transactions[].fiscalData.printData[].label</p>
            <p style="margin-bottom:0;">IF NO VALUE: "Fiscal service is offline" localized is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_fiscal_value</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Fiscal value</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Fiscal / Fiscal group (Fiscal QR code will be printed automatically)</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Auditor Receipt</em>transactions[].printData[].value</p>
            <p><em>Otherwise</em>transactions[].fiscalData.printData[].value</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_vat_total_tax</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">VAT total with tax</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>VAT Breakdown Row / No</p>
            <p style="margin-bottom:0;">Note: In the 9.0.1 app build, this will change to "Any". </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].vatRates[].totalTax (summation)</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_loyalty_reward_code</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Loyalty reward code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">transactions[].rewardList[].code</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_loyalty_reward_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Loyalty reward name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">transactions[].rewardList[].rewardName</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_loyalty_reward_value</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Loyalty reward value used in transaction </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">transactions[].rewardList[].amount</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_naf_code</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">NAF Code is used to identify the business sector of an enterprise. It is also used for
            France fiscal compliance.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Any / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.0.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].nafCode</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_gc_balance</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Gift card purchase value</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Products / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.2.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].gcBalance</p>
            <p><em>Returns</em>transactions[].returnProductList[].gcBalance</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_gc_tender_balance</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Gift card balance</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Payment Tenders / No</p>
            <p style="margin-bottom:0;">Note: Available in app build 9.2.1 for sales, 9.10.1 for refunds/exchanges</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].tenders[].tenderBalance</p>
            <p><em>Returns</em>transactions[].refundPaymentDetails[].tenderBalance</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_payment_tender_type</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Payment tender type (e.g., Gift Card)</p>
            <p>Note: Must be used with "=IF" <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_receipt_create.htm&amp;release=264.0.0&amp;type=5" title="Set up custom Point of Sale receipt layouts by configuring store-level print receipts and using templates for order returns. Learn to disable receipts and revert to layouts from Modern POS 7.16.5 and earlier, ensuring consistent and tailored customer experiences."><u>function</u></a> to display text and value. E.g.,</p>
            <p>The logic below will display "Gift Card Remaining Balance:"</p>
            <p><em>=IF(:ps_payment_tender_type=Gift Card,Gift Card Remaining Balance:,)</em></p>
            <p>The logic below will display the gift card's remaining balance value, e.g., $10</p>
            <p style="margin-bottom:0;"><em>=IF(:ps_payment_tender_type=Gift Card,:ps_gc_tender_balance,)</em></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Payment Tenders / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.2.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_cash_tendered_amount</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Cash given by customer to associate before change in transaction</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Payment Tenders / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.2.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em><u>Online</u></em><em>Sale/Exchange</em>transactions[].tenders[].tenderedAmount</p>
            <p>Returns</p>
            <p>transactions[].refundPaymentDetails[].tenderedAmount</p>
            <p><em><u>Offline</u></em><em>Sale/Exchange</em>transactions[].tenders[].cashTenderedAmount</p>
            <p>Returns</p>
            <p>transactions[].refundPaymentDetails[].cashTenderedAmount</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_cash_change_amount</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Change given for cash transaction</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Payment Tenders / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.2.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em><u>Online</u></em><em>Sale/Exchange</em>transactions[].tenders[].changeBackAmount</p>
            <p>Returns</p>
            <p>transactions[].refundPaymentDetails[].changeBackAmount</p>
            <p><em><u>Offline</u></em><em>Sale/Exchange</em>transactions[].tenders[].cashChangeAmount</p>
            <p>Returns</p>
            <p>transactions[].refundPaymentDetails[].cashChangeAmount</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_delivery_date</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Item-level delivery date</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.9.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em></p>
            <p>transactions[].productList[].deliveryGroups[].dateTimeSlot.selectedTimeSlot (Date is
              formatted in the based on the device timezone)</p>
            <p><em>Returns</em></p>
            <p style="margin-bottom:0;">transactions[].returnProductList[].deliveryGroups[].dateTimeSlot.selectedTimeSlot (Date is
              formatted in the based on the device timezone)</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_pickup_date</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Item-level pickup date</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.9.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em></p>
            <p>transactions[].productList[].dateTimeSlot.selectedTimeSlot (Date is formatted in the based
              on the device timezone)</p>
            <p><em>Returns</em></p>
            <p style="margin-bottom:0;">transactions[].returnProductList[].dateTimeSlot.selectedTimeSlot (Date is formatted in the
              based on the device timezone)</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_pickup_info</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Item-level pickup information</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.9.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em></p>
            <p>transactions[].productList[].pickUpDetailList[].(firstName lastName)</p>
            <p><em>Returns</em></p>
            <p style="margin-bottom:0;">transactions[].returnProductList[].pickUpDetailList[].(firstName lastName)</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_pickup_info</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Order-level pickup information</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.10.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_pickup_email</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipt</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Displays pickup email email at item level</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.10.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_pickup_email</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipt</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Displays pickup email email at order level</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.10.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_pickup_phone</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipt</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Displays pickup phone number information at item level</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.10.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_o_pickup_phone</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipt</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Displays pickup phone number information at order level</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.10.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_registryId</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipt</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Displays the <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_gift_registries.htm&amp;release=264.0.0&amp;type=5" title="Gift registries are supported in the POS app through an SPI. Using the SPI, businesses can access gift registries. Shoppers can make purchases off the registrant's list that can be noted back for the correct amount updates. Registrants can also use the store POS to return registry items in one transaction, irrespective of how many orders those items originated from"><u>registry</u></a> ID of a product at item level </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 10.2.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">TBD</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_pickup_location</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Item pickup location</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Product / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>1) transactions[].productList[].pickupLocation.addressLine1 +</p>
            <p>transactions[].productList[].pickupLocation.city +</p>
            <p>transactions[].productList[]].pickupLocation.state +</p>
            <p>transactions[].productList[].pickupLocation.postalCity</p>
            <p>2) transactions[].productList[].pickupLocation.AddressLine1 +</p>
            <p>transactions[].productList[].pickupLocation.City +</p>
            <p>transactions[].productList[].pickupLocation.State +</p>
            <p>transactions[].productList[].pickupLocation.PostalCity</p>
            <p><em>Returns</em>1) transactions[].returnProductList[].pickupLocation.addressLine1 +</p>
            <p>transactions[].returnProductList[].pickupLocation.city +</p>
            <p>transactions[].returnProductList[].pickupLocation.state +</p>
            <p>transactions[].returnProductList[].pickupLocation.postalCity</p>
            <p>2) transactions[].returnProductList[].pickupLocation.AddressLine1 +</p>
            <p>transactions[].returnProductList[].pickupLocation.City +</p>
            <p>transactions[].returnProductList[].pickupLocation.State +</p>
            <p>transactions[].returnProductList[].pickupLocation.PostalCity</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_shipping_address</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Item-level shipping address</p>
            <p style="margin-bottom:0;">Note: Will not print registry details</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Product / No</p>
            <p style="margin-bottom:0;">Note: Available in 9.9.1 app build</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>Sale/Exchange</em>transactions[].productList[].deliveryGroups[].shippingAddress.(addressLine1,
              addressLine2)</p>
            <p><em>Returns</em>transactions[].returnProductList[].deliveryGroups[].shippingAddress.(addressLine1,
              addressLine2)</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_store_customString0</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Value that is mapped in Store - Field Mappings</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>TBD</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_store_customString1</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Value that is mapped in Store - Field Mappings</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>TBD</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_customer_invoice_reason_code</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer invoice reason code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>TBD</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_customer_invoice_reason_text</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer invoice reason text </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>TBD</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_customer_lottery_code</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer lottery code </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>TBD</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_duplicateReceiptText</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Indicates reprinted receipts </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>TBD</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_reference_receipt_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Receipt ID used for reference </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>TBD</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Store Associate Profile</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_associate_first_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, App Config, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">First name of the logged-in store associate who completed transaction; reprinted
            receipts will print the same associate information as the original receipt</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>If Sales Associate Id
                Matching:</em>transactions[].storeAssociate.storeAssociateID.firstName</p>
            <p><em>Otherwise </em></p>
            <p>POS Provided</p>
            <p><em>Sales Associate Id Determined By First Matching ID:</em>a)
              transactions[].productList[].salesAssociateAttribution[].storeAssociateId</p>
            <p>b) transactions[].storeAttribution.storeAssociateId</p>
            <p>c) transactions[].storeAssociate.storeAssociateID</p>
            <p>d) Provided By POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_associate_last_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, App Config, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Last name of the logged-in store associate who completed transaction; reprinted
            receipts will print the same associate information as the original receipt</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>IF Sales Associate Id
                Matching:</em>transactions[].storeAssociate.storeAssociateID.lastName</p>
            <p><em>Otherwise </em></p>
            <p>POS Provided</p>
            <p><em>Sales Associate Id Determined By First Matching ID:</em>a)
              transactions[].productList[].salesAssociateAttribution[].storeAssociateId</p>
            <p>b) transactions[].storeAttribution.storeAssociateId</p>
            <p>c) transactions[].storeAssociate.storeAssociateID</p>
            <p>d) Provided By POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_associate_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Name of the logged-in store associate who completed transaction; reprinted receipts
            will print the same associate information as the original receipt</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>IF Sales Associate Id
                Matching:</em>transactions[].storeAssociate.storeAssociateID.firstName +
              transactions[].storeAssociate.storeAssociateID.lastName</p>
            <p><em>Otherwise </em></p>
            <p>POS Provided</p>
            <p><em>Sales Associate Id Determined By First Available ID:</em>a)
              transactions[].productList[].salesAssociateAttribution[].storeAssociateId</p>
            <p>b) transactions[].storeAttribution.storeAssociateId</p>
            <p>c) transactions[].storeAssociate.storeAssociateID</p>
            <p>d) {POS stored sales associate}</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_associate_email</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Email of the logged-in store associate who completed transaction; reprinted receipts
            will print the same associate information as the original receipt</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>TBD</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_associate_role</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, App Config - Store Associate Profile</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Role of the logged-in store associate who completed transaction; reprinted receipts
            will print the same associate information as the original receipt</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "STORE_ASSOCIATE" is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_associate_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>ID of the store associate who processed the transaction; reprinted receipts will print
              the same associate information as the original receipt</p>
            <p style="margin-bottom:0;">Note: This tag doesn't print the ID of the associate credited for the sale through sales
              attribution, which can be different from the associate who processed the transaction. The
              tag resolves the same way on standard receipts, order-level gift receipts, and SKU-level
              gift receipts.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Store Associate Id Determined By First Available ID:</p>
            <p>1) transactions[].storeAttribution.storeAssociateId</p>
            <p>2) transactions[].storeAssociate.storeAssociateID</p>
            <p>3) Associate ID provided by POS</p>
            <p>Doesn't use transactions[].productList[].salesAssociateAttribution[].storeAssociateId</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Url Deep Link</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_p_size</p>
            <p>/</p>
            <p style="margin-bottom:0;">URL Deep Link</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Used to substitute the selected product's size query parameter of a URL deep link on
              PDP</p>
            <p>E.g., By configuring the following URL in URL deep link
              <code>https://example.com?productSize=:ps_p_size</code> the app will load the URL in a
              web view where the URL has substituted product size as a query parameter that is selected on
              the PDP
            </p>
            <p style="margin-bottom:0;">Note: Only valid on PDP layout</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Products / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><em>URL Deep Link </em></p>
            <p>URL deep link configured on PDP. size of the product displayed on PDP</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">User Loyalty Profile</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_current_loyalty_tier_subtitle</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Current Loyalty Tier subtitle text</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_current_loyalty_tier_title</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Current Loyalty Tier title text</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_current_loyalty_points</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Current Loyalty points</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" is printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_current_reward_points</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Current reward points</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" is printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_current_tier_date</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Date of reaching current loyalty tier</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_current_tier_expiry_date</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Date when the current loyalty tier expires</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_current_loyalty_tier_display</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Display name of next loyalty tier</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_next_loyalty_tier_display</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Display name of next loyalty tier</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_next_loyalty_tier_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Level name of next loyalty tier</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_total_points</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Lifetime Loyalty points</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_loyalty_custom</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Logged-in customer’s custom loyalty attribute</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_account_number</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Loyalty profile ID of logged-in user</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_current_loyalty_tier_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Name of current level of loyalty tier</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_next_loyalty_tier_subtitle</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Next Loyalty Tier subtitle text</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_next_loyalty_tier_title</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Next Loyalty Tier title text</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_num_cash_rewards</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Number of cash rewards the user has</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_points_to_next_tier</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Number of points to the next tier loyalty status</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_num_rewards</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Number of rewards the user has</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_current_credits</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Store credits available</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_points_to_next_reward</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Number of points till the next reward</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_num_rewards_total</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Total dollar value of rewards</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_num_rewards_total_2</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Total value of available rewards total</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_num_cash_rewards_total</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Total value of the cash rewards the user has</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_num_rewards_total_2_no_dec</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Total value of available rewards total (no decimal)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_num_cash_rewards_total_no_dec</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Loyalty Settings</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Total value of the cash rewards the user has</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: 0 in localized currency is printed.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">User Profile</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_profile_fulladdress</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s full address </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_profile_addressline1</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s first address line</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>1) transactions[].profile.address.addressLine1 +</p>
            <p>transactions[].profile.address.addressLine2 (if value)</p>
            <p>2) transactions[].shippingAddress.addressLine1 +</p>
            <p>transactions[].shippingAddress.addressLine2</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_profile_addressline2</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s second address line</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>1) transactions[].profile.address.city +</p>
            <p>transactions[].profile.address.postalCode</p>
            <p>2) transactions[].shippingAddress.city +</p>
            <p>transactions[].shippingAddress.postalCode</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_profile_addressline3</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer's third address line</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>1) transactions[].profile.address.addressLine3 +</p>
            <p>transactions[].profile.address.state +</p>
            <p>transactions[].profile.address.country (if value)</p>
            <p>2) transactions[].shippingAddress.addressLine3 +</p>
            <p>transactions[].shippingAddress.state +</p>
            <p>transactions[].shippingAddress.countryCode</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_profile_city</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s city</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_profile_country_code</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s country code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].profile.companyName</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_profile_country</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s country</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_customer_tax_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s account tax ID</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].profile.taxInfo.taxId</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_salutation</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer's address salutation</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_company_addressline1</p>
            <p>/</p>
            <p style="margin-bottom:0;">Layouts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s company address line 1</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Not extracted from "transactions" data; provided by POS.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_company_addressline2</p>
            <p>/</p>
            <p style="margin-bottom:0;">Layouts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s company city</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Not extracted from "transactions" data; provided by POS.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_company_city</p>
            <p>/</p>
            <p style="margin-bottom:0;">Layouts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s company city</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Not extracted from "transactions" data; provided by POS.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_company_country</p>
            <p>/</p>
            <p style="margin-bottom:0;">Layouts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s company country</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Not extracted from "transactions" data; provided by POS.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_company_email</p>
            <p>/</p>
            <p style="margin-bottom:0;">Layouts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s company email</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Not extracted from "transactions" data; provided by POS.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_company_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Layouts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s company name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Not extracted from "transactions" data; provided by POS.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_company_phone</p>
            <p>/</p>
            <p style="margin-bottom:0;">Layouts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s company phone</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Not extracted from "transactions" data; provided by POS.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_company_zip</p>
            <p>/</p>
            <p style="margin-bottom:0;">Layouts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s company ZIP code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Not extracted from "transactions" data; provided by POS.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_company_state</p>
            <p>/</p>
            <p style="margin-bottom:0;">Layouts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s company state</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Not extracted from "transactions" data; provided by POS.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_company_tax_vat_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Layouts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s company tax vat ID</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Not extracted from "transactions" data; provided by POS.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_government_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Layouts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s government ID</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Not extracted from "transactions" data; provided by POS.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_customer_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer ID</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_alternate_customer_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer's alternate account ID</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].profile.alternateCustomerId (First four letters)</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_email</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer's email</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_first_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer's first name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>1) transactions[].profile.firstName</p>
            <p>2) transactions[].profile.address.firstName</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_customer_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s full name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_profile_home_phone_number</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer's home phone number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_last_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay, Receipts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer's last name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>1) transactions[].profile.lastName</p>
            <p>2) transactions[].profile.address.lastName</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_birthday</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s birthday</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_gender</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s gender</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_num_orders_completed</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Number of completed orders</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_num_addresses</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Number of addresses in customer’s profile</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_num_orders_placed</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Number of orders placed</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_num_payment_cards</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Number of card payments in customer’s profile</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_customer_phone</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s phone number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_profile_state</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s state</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_num_wishlist_products</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Total number of products in wishlist</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: "0" printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_profile_preferred_language</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s preferred language</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_profile_zip</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer’s ZIP code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_c_customer_group</p>
            <p>/</p>
            <p style="margin-bottom:0;">Receipts, Layouts</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Customer's segment (for example, veterans.)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Any / No</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].profile.customerGroup</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Wine Loyalty</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_club_contact_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Club contact ID</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_club_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Club ID</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_club_membership_id</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Club membership ID</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_club_name</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Club name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_profile_company</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Company name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>transactions[].profile.companyName</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>:ps_profile_title</p>
            <p>/</p>
            <p style="margin-bottom:0;">Text Overlay</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Profile title</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Any / No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Not extracted from "transactions" data; provided by POS</p>
            <p style="margin-bottom:0;">IF NO VALUE: Nothing printed</p>
          </td>

        </tr>
      </tbody>
    </table>