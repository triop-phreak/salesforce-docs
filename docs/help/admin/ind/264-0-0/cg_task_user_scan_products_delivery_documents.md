---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ed0273b7054e4c35501e2e8ccf6fa1257069e63b1ef5ff0dfbb1af5619ef85d
title: Scan and Add Products in Delivery Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_scan_products_delivery_documents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_scan_products_delivery_documents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a916e62f9ec1e147a689e7be2e73a588a21a2e1bad13cf0c5346f64fc133463a
description: Drivers on an active tour and visit with completed start-of-day tasks can use the scan feature in the Consumer Goods offline mobile app to add available vehicle stock to deliveries and to increase existing product quantities. User-defined scan settings apply during the current session.
products:
  - Consumer Goods
release: "264"
---
# Scan and Add Products in Delivery Documents

Drivers on an active tour and visit with completed start-of-day tasks can use the scan feature in the Consumer Goods offline mobile app to add available vehicle stock to deliveries and to increase existing product quantities. User-defined scan settings apply during the current session.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16072e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16072e60 ">To work with delivery documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16072e60 ">
              <p>CGCloud Tour Driver </p>
              <p>OR</p>
              <p>CGCloud Retail Tour Driver AND CGCloud Retail
                User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Direct Store Delivery for Consumer Goods Offline Mobile
                App</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that the tour and the visit are in progress, and the start-of-the-day activities are complete.

- You can scan and add a new product to a delivery document if your your admin enables the Add Allowed setting in the order item template. You can increase the existing quantity of products using scan irrespective of the Add Allowed setting set by your admin.
- As a driver, you can specify the item type, scan increment, and scan behavior on the settings page. To access the settings, simply select the context menu on the document item page. When you add or scan products, the settings you specify are used instead of the order item template settings made by your admin. The adjusted settings are only relevant for the current document or order session. These settings aren’t saved outside the order or document. You can scan a product using the standard or default unit of measure or any other relevant unit of measure.

To scan and add products to a delivery document:

1. On the Delivery Cockpit, go to the Delivery Documents card and tap a delivery document.
2. On the Items tab, to scan and add products, tap **Scan Product**.
3. Scan the product barcode.
    
    Scanned products not on the list are added with a default quantity. Product that are already on the list are highlighted. Repeated scans increase quantity based on the defined scanning increment and admin configuration.
4. Provide the reason type under the Quantity Difference (UoM) section and tap **back**.
    
    You can view only the actual quantity and aggregated amount for products that you added via a scan.

#### See Also

- [Configurations for Delivery Documents](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_configurations_delivery_documents_for_mobileapp.htm&language=en_US)