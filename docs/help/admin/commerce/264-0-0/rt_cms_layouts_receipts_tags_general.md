---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bec7309b3853a6c1ebf4428b17dd5a84c2a6dff760ec3f4923954ebfab18e18
title: General Receipt Component Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_general.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_general.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f5ca11ff16286d753243ecb9ef311ca1353c6e262bc587ffdb6b5c08274ea21
description: Understand the print and email tags for use in any of Point of Sale receipt components and see the templates they are included in.
products:
  - Commerce
release: "264"
---
# General Receipt Component Tags

Understand the print and email tags for use in any of Point of Sale receipt components and see the templates they are included in.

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
            <td class="slds-cell-wrap" style="vertical-align:top;">Merchant logo</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{MerchantLogo}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Share Payment Link</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Print date of the receipt</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{print_date}</td>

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

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Receipt lines tag name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{receipt_lines_tag_name}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Receipt line that acts as a placeholder</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{receipt_lines_placeholder}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Adds a page break in the template</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{page_break}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Major version</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_major_version</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Build number of POS app at time of printed receipt</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_build_num</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Build version of POS app at time of printed receipt</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_build_version</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Current date</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_todays_date</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store_current_date}</td>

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
            <td class="slds-cell-wrap" style="vertical-align:top;">Current time stamp in "MM/dd/yyy HH:mm a" format</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_current_time</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Current timestamp at time of printed receipt</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_current_timestamp</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Current timestamp with seconds at time of printed receipt</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_current_timestamp_with_seconds</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Register's ID at order level</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_register_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{register_id}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Transaction Print Receipt </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store register ID </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_store_register_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Merchant's country code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_merchant_country_code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Platform</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_platform</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">NAF code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_naf_code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference receipt ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_reference_receipt_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
        </tbody>
      </table>