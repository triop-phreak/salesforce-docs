---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eeff1ab2db82c9733a6aa5f05d8fdc46ab2219726bf40e40a225c809c102cd33
title: Receipt Inventory Component Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0ce2bd619b48f07bd5ddb1aa92e7866f2903b9d2a7002a7dd85d3af1594a147
description: Understand the print and email tags for the inventory component of Point of Sale receipts and see the templates they are included in.
products:
  - Commerce
release: "264"
---
# Receipt Inventory Component Tags

Understand the print and email tags for the inventory component of Point of Sale receipts and see the templates they are included in.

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
            <td class="slds-cell-wrap" style="vertical-align:top;">Current date of the inventory transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{cur_date}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Purchase Order Receipt</li>

                <li>Return To Vendor Transfer</li>

                <li>Store To Store Transfer</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store associate who created the transfer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{created_by}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Return To Vendor Transfer</li>

                <li>Store To Store Transfer</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store location that is sending the inventory</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store_from}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Return To Vendor Transfer</li>

                <li>Store To Store Transfer</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Store location that is receiving the inventory</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{store_to}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Return To Vendor Transfer</li>

                <li>Store To Store Transfer</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Transfer type of the inventory transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{transfer_type}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Return To Vendor Transfer</li>

                <li>Store To Store Transfer</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Details of the inventory transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{detail}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Return To Vendor Transfer</li>

                <li>Store To Store Transfer</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product details of the inventory transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{product_details}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Purchase Order Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Quantity of the inventory transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{qty}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Return To Vendor Transfer</li>

                <li>Store To Store Transfer</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total items of the inventory transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{total_items}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Return To Vendor Transfer</li>

                <li>Store To Store Transfer</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Unit price of the inventory transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{unit_price}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Return To Vendor Transfer</li>

                <li>Store To Store Transfer</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total price of the inventory transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{total_price}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Return To Vendor Transfer</li>

                <li>Store To Store Transfer</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Order total price of the inventory transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{order_total_price}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Return To Vendor Transfer</li>

                <li>Store To Store Transfer</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Transfer notes of the inventory transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{transfer_notes}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Return To Vendor Transfer</li>

                <li>Store To Store Transfer</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Image URL of the inventory transaction</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">{img_url}</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Return To Vendor Transfer</li>

                <li>Store To Store Transfer</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>