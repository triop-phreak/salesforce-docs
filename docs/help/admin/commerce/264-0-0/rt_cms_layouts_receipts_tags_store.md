---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 852028779d762e1938cbf9142f6b56fd92cba98977668347fca94b97e212f23f
title: Receipt Store Component Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_store.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_store.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca6c77873202379f2bb1c4f800d664a2c8aca0110f15f9c0d6c381cf8f60e5a4
description: Understand the print and email tags for the store component of Point of Sale receipts and see the templates they are included in.
products:
  - Commerce
release: "264"
---
# Receipt Store Component Tags

Understand the print and email tags for the store component of Point of Sale receipts and see the templates they are included in.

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
            <td class="slds-cell-wrap" style="vertical-align:top;">Store ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_store_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store_id}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Purchase Order Receipt</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store's address line 1</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_store_addressline1</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store.address_line_1}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Purchase Order Receipt</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store's address line 2</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_store_addressline2</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store address</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store_address}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Purchase Order Receipt</li>

                <li>RTV Transfer</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link (10.1.1)</li>

                <li>Share Quote</li>

                <li>STS Transfer</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_store_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store_name}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Share Quote</li>

                <li>Share Payment Link (10.1.)</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store's city address</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store.city}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Customer Order Confirm</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store's state address</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store.state}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Customer Order Confirm</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store's postal zip code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store.postal_code}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Customer Order Confirm</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store's country address</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store.country}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Customer Order Confirm</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store's business name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store.business_name}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Customer Order Confirm</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store's primary phone number</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_store_phone_number</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store.primary_phone}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Customer Order Confirm</li>

                <li>Share Quote</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store's website link</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store.website}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Customer Order Confirm</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store's hours</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store.hours}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Customer Order Confirm</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store's latitude</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store.latitude}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Customer Order Confirm</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store's longitude</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store.longitude}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Customer Order Confirm</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store.store_code}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Customer Order Confirm</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Value mapped in CustomString0 - CustomString11 for current store</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_store_customStringN (where N = 0-11)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store.CustomerStringN} (where N = 0-11)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Customer Order Confirm</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number of orders that are ready for fulfillment or packing in the store</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_store_fulfill_order_ready_count</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">- </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number of orders that are awaiting packing or fulfillment in the store</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_store_fulfill_order_to_pack_count</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number of orders that have been successfully fulfilled or completed in the
              store</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_store_fulfilled_order_count</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number orders that have been cancelled or voided in the store</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_store_cancelled_order_count</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number of orders that have been picked up by customers from the store</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_store_pickedup_order_count</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number of orders for pickup that are awaiting packing or preparation in the
              store</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_store_pickup_order_to_pack_count</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number of orders for pickup that are ready and available for customers to collect from
              the store</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_store_pickup_order_ready_count</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Remaining store credit for a customer's account</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_remaining_store_credit</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total store credit allocated to a customer's account</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_total_store_credit</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
        </tbody>
      </table>