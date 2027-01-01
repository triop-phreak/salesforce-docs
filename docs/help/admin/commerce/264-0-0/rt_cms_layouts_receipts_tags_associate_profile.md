---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3338873fd19f3ceedaee7f5ca38a577ea2546b6362aa92814bbf8c610141fff
title: Receipt Associate Profile Component Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_associate_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_associate_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91fd64cc6e8d658eddace743df9af73c5a32fc6b076b0fe83803c0f62d491bc9
description: Understand the print and email tags for the associate profile component of Point of Sale receipts and see the templates they are included in.
products:
  - Commerce
release: "264"
---
# Receipt Associate Profile Component Tags

Understand the print and email tags for the associate profile component of Point of Sale receipts and see the templates they are included in.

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
            <td class="slds-cell-wrap" style="vertical-align:top;">Store associate's ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_associate_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{associate_id}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Share Cart</li>

                <li>Share Collection</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">First name of the logged-in store associate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_associate_first_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Last name of the logged-in store associate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_associate_last_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Name of the logged-in store associate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_associate_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Email address of the logged-in store associate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_associate_email</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Role of the logged-in store associate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_associate_role</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Employee first name for employee purchases, returns, and exchanges</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_employee_first_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Employee last name for employee purchases, returns, and exchanges</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_employee_last_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Employee ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_employee_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{employee_id}</td>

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
            <td class="slds-cell-wrap" style="vertical-align:top;">Employee email for employee purchases, returns, and exchanges</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_employee_email</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Email of the logged in customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_email</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">First name of the logged in customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_first_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Last name of the logged in customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_last_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Display all associates' IDs who are attributed to any product at the order
              level</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_attributed_associates</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{order_attributed_associate_id}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirmation</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Display all associates' names who are attributed to any product at the order
              level</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_order_attributed_associates_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{order_attributed_associate_name}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirmation</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Display a maximum of 13 attributed associates' IDs to the specific line item</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_product_attributed_associate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{product_attributed_associate_id}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirmation</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Display a maximum of 13 attributed associates' names to the specific line item</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_product_attributed_associate_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{product_attributed_associate_name}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Gift Receipt</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirmation</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>