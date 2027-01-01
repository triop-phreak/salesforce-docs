---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60ee71338efa383244279e5b53e7f8de76b93e5c63cddddc926f2e87ac4230bb
title: Set Up Your Field Service Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_set_up_parts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_set_up_parts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b302cbbbb70f7d2a904405676d397eb67a43d1f4ac6a793caaa432d29fddf04
description: Track and manage the storage, request, transfer, and consumption of every item in your inventory, and ensure that your mobile workforce has the right parts in stock to do their job.
products:
  - Field Service
release: "264"
---
# Set Up Your Field Service Inventory

Track and manage the storage, request, transfer, and consumption of every item in your inventory, and ensure that your mobile workforce has the right parts in stock to do their job.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

First, a little vocabulary review! Field service inventory management comes with a full toolbox of features. You can find these features in Salesforce as tabs or related lists:

- **Locations** are places, like warehouses, sites, or work vehicles, where inventory is stored.
- **Product items** represent products in your inventory stored at a particular location, such as bolts stored in a warehouse. Each product item is associated with a product and a location in Salesforce. If a product is stored at multiple locations, the product will be tracked in a different product item for each location.
- **Products required** are products that are needed to complete a work order or work order line item.
- **Products consumed** are product items that were used to complete a work order, and are no longer in your inventory.
- **Product item transactions** describe actions performed on a product item. They’re auto-generated records that help you track when a product item is replenished, consumed, or adjusted.
- **Product requests** are orders for products, which you might create when stock is running low.
- **Product request line items** are subdivisions of a product request.
- **Product transfers** track the transfer of product items between inventory locations.
- **Return orders** track the return or repair of products.
- **Return order line items** are subdivisions of a return order.
- **Serialized Product** are products that are serialized. Each serialized product has a serial number.
- **Shipments** represent the shipment of product items between locations.

Now that you’ve got the important terms under your belt, it’s time to configure your org for inventory management.

- **[Customize Inventory Settings in Field Service](https://help.salesforce.com/s/articleView?id=service.fs_parts_settings.htm&release=264.0.0&type=5)**  
    To control how your team manages inventory, customize page layouts and assign user permissions.
- **[Create Inventory Locations for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_locations.htm&release=264.0.0&type=5)**  
    Locations are places, like warehouses, customer sites, or work vehicles, where inventory is stored for a field service operation. Create locations so you can track the items stored there and restock when necessary.
- **[Create Product Items to Represent Inventory](https://help.salesforce.com/s/articleView?id=service.fs_create_parts.htm&release=264.0.0&type=5)**  
    After you customize your field service inventory settings, track where your inventory is stored by creating product items.
- **[Create Serialized Inventory](https://help.salesforce.com/s/articleView?id=service.fs_create_serialized_inventory.htm&release=264.0.0&type=5)**  
    In Field Service, use serialized products to assign a serial number to an asset type to track and manage your inventory.
- **[Create Product Service Campaigns in Field Service](https://help.salesforce.com/s/articleView?id=service.fs_setup_product_service_campaigns.htm&release=264.0.0&type=5)**  
    Track and manage a product recall, manual firmware upgrade, safety or compliance audit, end-of-life communication, or similar product update.
- **[Set Up Assets](https://help.salesforce.com/s/articleView?id=service.assets_implement.htm&release=264.0.0&type=5)**  
    Use Field Service to track, maintain, and optimize assets. While products represent the items that your company sells, assets represent the specific products your customers have purchased.
- **[Manage Your Field Service Inventory](https://help.salesforce.com/s/articleView?id=service.fs_manage_inventory.htm&release=264.0.0&type=5)**  
    Stay on top of the movement of inventory in your field service operation. Learn how to request and transfer products, track consumption, and process customer returns.

#### See Also

- [Manage Your Field Service Inventory](https://help.salesforce.com/s/articleView?id=service.fs_manage_inventory.htm&release=264.0.0&type=5 "Stay on top of the movement of inventory in your field service operation. Learn how to request and transfer products, track consumption, and process customer returns.")
- [Set Up Inventory Access for Mobile Workers](https://help.salesforce.com/s/articleView?id=service.mfs_products_location.htm&release=264.0.0&type=5 "Customize your page layouts and user permissions so that your team can take care of inventory management tasks. For example, give mobile workers the ability to log product consumption, create product requests, and keep their service vehicle inventory current. Inventory management is supported on both Android and iOS.")