---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2ae0bc352571d6a50d5c44f5add31773bf988c47a93158dc3d6ceb40c24ce02
title: Create Assortments and Assortment Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_create_assortments_assortment_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_assortments_assortment_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 469080e7d8ddcfed0ce335fb5440f62b921d472183ae41772fcfd5e77731d415
description: Define product assortments (Assortment) and add valid products (AssortmentProduct) to establish standardized lists of orderable SKUs for your customer accounts and warehouse locations.
release: "264"
---
# Create Assortments and Assortment Products

Define product assortments (Assortment) and add valid products (AssortmentProduct) to establish standardized lists of orderable SKUs for your customer accounts and warehouse locations.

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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d7217e72">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7217e72 ">To create assortments and assortment products:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7217e72 ">Order Capture for Manufacturing</td>

        </tr>
      </tbody>
    </table>

An assortment is a standardized list of products or SKUs that a customer account or warehouse location is authorized to buy. Create assortments and add products to them, then link the assortments to accounts or warehouse locations to control product availability during order capture.

- **[Create an Assortment Specification](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_assortment_specification.htm&release=264.0.0&type=5)**  
    An assortment specification (AssortmentSpec) acts as a reusable template that defines rules and properties across multiple assortments. This template is optional.
- **[Create Assortments](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_assortments.htm&release=264.0.0&type=5)**  
    Create an assortment to define a list of authorized products for a business unit or market.
- **[Add Products to the Assortment](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_add_products_to_assortment.htm&release=264.0.0&type=5)**  
    Add valid products to an assortment to define the SKUs that customer accounts or warehouse locations are authorized to order.
- **[Create Store Assortments for Account Availability](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_store_assortments.htm&release=264.0.0&type=5)**  
    Attach assortments to customer accounts using store assortments (StoreAssortment) to control product availability across account hierarchies.
- **[Create Location Assortments for Direct Store Delivery](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_location_assortments_dsd.htm&release=264.0.0&type=5)**  
    Link product assortments to physical warehouse locations using Location Assortments (LocationAssortment) and Associated Locations (AssociatedLocation) to support Direct Store Delivery (DSD) order workflows.