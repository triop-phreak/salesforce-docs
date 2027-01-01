---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e64123d607e73f3ba2d78c9daa46708dc3f507bd9e9b44fcb635c0a85f6d2d3
title: Receipt Billing/Shipping Component Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_billing_shipping.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_billing_shipping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 056d6a2ac80791c0dd9fd33de02d724eb2c8b35b60a5d3b1e0cccd763a1ed4c6
description: Understand the print and email tags for the billing/shipping component of Point of Sale receipts and see the templates they are included in.
products:
  - Commerce
release: "264"
---
# Receipt Billing/Shipping Component Tags

Understand the print and email tags for the billing/shipping component of Point of Sale receipts and see the templates they are included in.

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
            <td class="slds-cell-wrap" style="vertical-align:top;">Billing address</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> -</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><code>{billing_address}</code></p>
              <p style="margin-bottom:0;">Must be configured between
                <code>{billing_address_start}</code> and
                <code>{billing_address_end}</code>.
              </p>
            </td>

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
            <td class="slds-cell-wrap" style="vertical-align:top;">Billing phone number </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{billing_phone_number}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Customer Order Confirm</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Shipping phone number</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{shipping_phone_number}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Customer Order Confirm</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Shipping address line 1 of transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_shipping_addressline1</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>{shipping_address}</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Refund Confirm</li>

                <li>Share Quote</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Shipping address line 2 of transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_shipping_addressline2</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Shipping address line 3 of transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_shipping_addressline3</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Shipping city of transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_shipping_city</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Shipping state of transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_shipping_state</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Shipping ZIP code of transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_shipping_zip</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Shipping country code of transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_shipping_country_code</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Customer's full name of shipping the transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_shipping_customer_name</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Shipping phone number of transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_shipping_phone</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Shipping total of transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_o_shipping_charges</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>{shipping_total}</code></td>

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
            <td class="slds-cell-wrap" style="vertical-align:top;">Shipping method at product level</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_p_shipping_method_name</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Estimated shipping method at product level</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_p_shipping_method_ETA</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
        </tbody>
      </table>