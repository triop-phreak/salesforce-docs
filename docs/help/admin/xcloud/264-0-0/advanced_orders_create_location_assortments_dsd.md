---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44be63c8683ec56c0a6f3e25cfb551d011f5aeace81fb11317c8b857e13bacf4
title: Create Location Assortments for Direct Store Delivery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_create_location_assortments_dsd.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_location_assortments_dsd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c7267cd64ae079b7863918d95c6132e770867b2d971eeff7f26d5a281b16d52
description: Link product assortments to physical warehouse locations using Location Assortments (LocationAssortment) and Associated Locations (AssociatedLocation) to support Direct Store Delivery (DSD) order workflows.
release: "264"
---
# Create Location Assortments for Direct Store Delivery

Link product assortments to physical warehouse locations using Location Assortments (LocationAssortment) and Associated Locations (AssociatedLocation) to support Direct Store Delivery (DSD) order workflows.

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
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d6175e72">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6175e72 ">To create location assortments and associate locations:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6175e72 ">Order Capture for Manufacturing</td>

        </tr>
      </tbody>
    </table>

Location assortments support Direct Store Delivery workflows by linking the products stocked at a physical warehouse to the customer accounts that warehouse supplies. First link an assortment to a warehouse location, then link that warehouse location to a customer account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-advanced_orders-264-0-0-production-enus/ffd56517-9dac-48fc-8ff5-f8646ded748e/images/icon_note.png)

Note When a sales rep launches a Direct Store Delivery (DSD) order template that has location-based authorization enabled on the order specification, the Order Rule Framework identifies the warehouse stock point linked through the associated location. The order screen then automatically filters and displays only the products currently stocked at that warehouse based on the active location assortment.

- **[Link Assortments to a Warehouse Location](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_link_assortments_to_warehouse_location.htm&release=264.0.0&type=5)**  
    Create a Location Assortment (LocationAssortment) to link the products physically stocked at a warehouse or distribution center to that location.
- **[Link the Warehouse Location to a Customer Account](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_link_warehouse_location_to_account.htm&release=264.0.0&type=5)**  
    Create an Associated Location (AssociatedLocation) to link the warehouse that supplies inventory to the customer account that receives shipments.