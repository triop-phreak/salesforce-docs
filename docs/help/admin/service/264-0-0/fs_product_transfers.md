---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 504431f9e1ac4459045bca7b9cd297a3ea874e842b6d0794713513c5c6e9401f
title: Guidelines for Transferring Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_product_transfers.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_product_transfers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ee73223f44220810833ed3e5dbe1305f7761bd7b71a108a501debc4e957757d
description: Product transfers track inventory movement between locations in field service. Learn how manage inventories with product transfers, and how product transfers interact with other inventory management records.
products:
  - Field Service
release: "264"
---
# Guidelines for Transferring Inventory

Product transfers track inventory movement between locations in field service. Learn how manage inventories with product transfers, and how product transfers interact with other inventory management records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Associate Product Transfers with Product Requests

Typically, you create product transfers in response to a product request. You also can create a series of product transfers to track the initial stocking of a new mobile worker's service vehicle.

If a product transfer is fulfilling a product request, create one product transfer for each product request line item so that you can track the status of each part. The Product Transfers related list shows all product transfers associated with the request’s line items. And, product request line items have their own Product Transfers related list.

## Associate Product Transfers with Shipments

To monitor inventory movement, create shipments and link them to product transfers. Shipments contain information about the products on board, the shipping carrier, and the expected delivery date.

For example, you create a product request for 50 hammers and 40 boxes of nails at Warehouse C. The product request has two line items: one for hammers, and one for nails. To fulfill the request, your inventory manager creates two product transfers—one for each line item—that indicate that the hammers and nails are to be transferred from Warehouse B. The manager creates a shipment to track the transfer and then enters it in the Shipment field on both product transfers. The product request shows the related product transfers.

You can associate a shipment with multiple product transfers in the Product Transfers related list. A shipment’s product transfers can each be related to different product request line items from one or more product requests.

## Update or Delete Product Transfers

If a product transfer isn't marked received, you can edit it normally. You can't update received transfers, but you can delete them. When you delete a transfer:

- The Quantity on Hand of the source and destination product items reverts to the pretransfer quantity.
- Product item transactions with a transaction type of Adjusted are added to the source and destination product items.

## Transfer Serialized Inventory

For higher-value inventory such as computers, you can create one product item record per item so that you can record each item’s serial number on the product item record and then track the item’s movement.

Product transfers for serialized product items is in beta and is permitted only if you enroll in the beta program. When a product transfer for a serialized product item is marked received, the product item’s location automatically updates to reflect the transfer. This functionality has these limitations:

- The Location field on serialized product items can’t be updated manually.
- When a product transfer associated with a serialized product item is marked received, no product item transaction is created.
- Partial transfers of serialized product items aren’t permitted. A product transfer whose source product item is serialized can be marked received only if the product transfer’s Quantity Sent and Quantity Received are equal to the product item’s Quantity On Hand.

## Mark Product Transfers Received

Selecting **Received** on a product transfer indicates that the items were added to the inventory at their destination. Marking a product transfer prompts these actions.

- **Product items are updated or created.** Product items track the quantity of a particular product at a particular location. For example, a product item can represent all the hammers at Warehouse A. When a product is transferred from one location to another, the quantity at the source location decreases to reflect the transfer.
    - If there's a product item for the transferred products that are stored at the destination, the quantity increases to reflect the transfer.
    - The first time that a product is stored at the location, a product item is automatically created that reflects the quantity transferred there.For example, if Service Van B never contained hammers, there's no hammer product item record at Service Van B. When hammers are transferred to Service Van B, a product item is created that shows the number of hammers transferred.
- **Product item transactions are created.** When you mark a transfer received, a product item transaction with a type of Transferred is created to represent the increase in stock at the destination. If a source location or source product item is specified, a second transaction is created to represent the decrease of stock at the source. The first transaction’s quantity is positive because stock is added; the second transaction’s quantity is negative. These transactions appear in the Product Item Transactions related list on the related product transfer, source product item, and destination product item so that you can quickly review past transactions at your inventory locations.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_example.png)

Example Warehouse A has 100 hammers in stock. Your new mobile worker, Jessica, has her service van, and you created a location to represent the van in Salesforce. You create a product transfer to track the transfer of five hammers from Warehouse A to Jessica’s van. Because Jessica’s van contains no hammers, selecting Received on the transfer causes these events.

- The quantity on the existing product item for hammers stored at Warehouse A decreases from 100 to 95
- A second product item is created that has these settings:
    - Product: Hammer
    - Quantity: 5
    - Location: Jessica’s Van
- A product item transaction is created for the hammer product item with a transaction type of Transferred and a quantity of 5.

#### See Also

- [Product Request and Transfer Fields](https://help.salesforce.com/s/articleView?id=service.fs_part_requests_fields.htm&release=264.0.0&type=5 "Product requests, product request line items, product transfers, and shipments have these fields. Some fields aren’t visible or editable depending on your page layout and field-level security settings.")