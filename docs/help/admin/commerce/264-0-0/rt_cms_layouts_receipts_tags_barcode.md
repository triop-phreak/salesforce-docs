---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d3acc13041b88437be0dcd13a3c97f3386e41f3b1534b03eda68806beb0763d
title: Receipt Barcode Component Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_barcode.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_barcode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f9f2fe1a9195aee7b1dc71e3683bb480987b3e369a5417dd190dd8c61364bb0
description: Understand the print and email tags for the barcode component of Point of Sale receipts and see the templates they are included in.
products:
  - Commerce
release: "264"
---
# Receipt Barcode Component Tags

Understand the print and email tags for the barcode component of Point of Sale receipts and see the templates they are included in.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177668e39">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177668e42">Print Tag</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177668e45">Email Tag</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177668e48">Applicable Email Templates</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177668e39 ">Transfer order ID’s barcode</td>

            <td data-label="Print Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d177668e42 ">-</td>

            <td data-label="Email Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d177668e45 "><code>{OrderCode128BarcodeUrl}</code></td>

            <td data-label="Applicable Email Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d177668e48 ">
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
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177668e39 ">Order QR barcode</td>

            <td data-label="Print Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d177668e42 ">-</td>

            <td data-label="Email Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d177668e45 ">{OrderQRBarcodeUrl}</td>

            <td data-label="Applicable Email Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d177668e48 ">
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
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177668e39 ">Product barcode</td>

            <td data-label="Print Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d177668e42 ">-</td>

            <td data-label="Email Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d177668e45 ">{ProductBarcodeUrl}</td>

            <td data-label="Applicable Email Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d177668e48 ">
              <ul>
                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>