---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c34bd555fab31b7c97bbfdbee68df97a0d5bfafafdff3fcf93dba3b9010552f
title: Link the Warehouse Location to a Customer Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_link_warehouse_location_to_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_link_warehouse_location_to_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f260f8ff0b783065208524cbb9c45e97a0fc892591072496573c1b75528b32cc
description: Create an Associated Location (AssociatedLocation) to link the warehouse that supplies inventory to the customer account that receives shipments.
release: "264"
---
# Link the Warehouse Location to a Customer Account

Create an Associated Location (AssociatedLocation) to link the warehouse that supplies inventory to the customer account that receives shipments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Associated Locations**.
2. Click **New**.
3. Select the customer Account receiving shipments.
4. Select the warehouse location supplying the inventory.
5. Set the **Type** to **Warehouse** or **Distribution Center**.
6. Save your changes.