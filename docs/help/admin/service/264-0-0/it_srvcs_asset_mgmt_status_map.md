---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4450f027c1fc1a3830bb8ee6f18c65be66995cc1ce78bbd1491e02524e88e87f
title: Configure Asset Status Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_status_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_status_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4f547983fc45ebb57522ce0588a4edf9d15e6086c4b136abb5aab22f1577e0e
description: Map dynamic asset statuses to product item quantity fields. The asset status-mapping framework dictates how individual asset statuses roll up into aggregate quantity fields on product item records.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configure Asset Status Mappings

Map dynamic asset statuses to product item quantity fields. The asset status-mapping framework dictates how individual asset statuses roll up into aggregate quantity fields on product item records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d126025e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126025e72 ">To configure asset-based locations</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126025e72 "><strong>Manage Locations</strong> and <strong>Hardware Asset Management - Inventory Manager</strong></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126025e72 ">To create custom asset statuses</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126025e72 "><strong>Customize Application</strong></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126025e72 ">To configure status-mapping rules</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126025e72 "><strong>Hardware Asset Management - Asset Manager</strong></td>

          </tr>
        </tbody>
      </table>

- To prevent sync issues, always add an asset mapping in Setup _before_ creating asset records with that custom status.
- Verify that your organization has the required licenses, location settings, and product configurations. Set org-wide defaults for product items and locations to **Public Read**.

## Turn on Asset Based Inventory on a Location

Configure locations and establish status-mapping rules to drive an automated framework. The system evaluates the underlying asset status and rolls up mapped values to corresponding product item quantity fields.

1. From the App Launcher, find and select **IT Hardware Asset Management**.
2. Select **Locations**.
3. Select the stockroom or storage location to configure.
4. Select **Edit**.
5. Select **Inventory Location**.
6. In **Usage Type**, select **Asset based**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
    
    Note You can't change the **Location Usage Type** if serialized products link to product items at this location.
7. Save your changes.

## Create a Custom Asset Status

Add a custom value to the asset status picklist to track states outside default offerings.

1. From Setup, open **Object Manager** and select **Asset**.
2. Select **Fields & Relationships**, then select **Status**.
3. In the Asset Status Picklist Values section, select **New**.
4. Enter your custom status value, such as `Available - Refurbished`.
5. Save your changes.

## Configure Mappings in the ITAM Setup Console

1. From Setup, enter IT Asset Management in the Quick Find box and select **Asset Status Mapping**.
2. Select the **Status Category** tab.
    1. Click **Add Mapping Field**.
    2. Under Asset Status, select your custom status.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
        
        Note If you don't see your custom status value, refresh your browser.
    3. Under Asset Status Category, select the parent category (for example, map `Available - Refurbished` to `In Stock`).
3. Select the **Inventory Quantity** tab.
    1. Click **Add Mapping Field**.
    2. Select the Asset Status and pair it with the corresponding Product Item Quantity field (for example, Quantity On Hand, Quantity Damaged, Quantity On Hold, Quantity Allocated, or Quantity In Transit).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
        
        Note If a single status updates multiple quantity fields (for example, Defective), add two separate mapping rows for that status.
4. Select the **Lifecycle Status** tab.
    1. In the Value column, locate the standard business event or transaction type you want to configure (for example, **Fulfillment Order Sent** or **Disposal Complete**).
    2. In the corresponding Asset Status dropdown, select the target status the asset automatically transitions to when that event occurs (for example, map **Fulfillment Order Sent** to `In Transit`).
5. Select the **Asset Search** tab.
    1. Click **Add Mapping Field**.
    2. In the new Value dropdown, select your target search context (for example, **Fulfillment Order Search**, **Return Order Search**, or **Disposal Order Search**).
    3. In the new Asset Status dropdown, select the status or statuses that dictate device eligibility during lookup operations for that search category (for example, map **Fulfillment Order Search** to `Available`).
6. Save your changes.