---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f60221d8ce0a966aad0b6427eb651dfbb843a98074eb8c8034d2f34088a59cc1
title: Receive Products from Transfer Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/is_request_transfer_receive.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.is_request_transfer_receive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b055c72c564a59fcf4e443e0ce5ccef583557c2be58e8b547d4e097be18d27e1
description: After a fellow rep accepts your product transfer request, you receive the inventory from them and close the transfer request.
products:
  - Life Sciences
release: "264"
---
# Receive Products from Transfer Requests

After a fellow rep accepts your product transfer request, you receive the inventory from them and close the transfer request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions
                with Health Cloud or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50.19239074953865%">
          <col style="width:49.80760925046135%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d154053e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154053e69 ">To mark Transfer Requests as Received</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154053e69 ">
              <p>“Edit” on Product Transfers</p>
              <p>“Edit” on Product Requests</p>
              <p>“Edit” on
                Product Items</p>
              <p>“Edit” on Serialized Products</p>
              <p>“Read” on
                Products</p>
              <p>Run Flows</p>
              <p style="margin-bottom:0;">Manage Users</p>
            </td>

          </tr>
        </tbody>
      </table>

The status of the transfer request must be Accepted before you can mark it as received.

1. On the Intelligent Sales mobile app, go to Sent Requests.
2. Tap the options icon for the request you want to close and tap **Mark as Received**.
3. On the next page, enter the quantity received, and add or scan the barcodes of the products received. You can scan barcodes by tapping the barcode scanner icon next to serial numbers section header.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The quantity received must match the number of serial numbers.
4. Tap **Done**.