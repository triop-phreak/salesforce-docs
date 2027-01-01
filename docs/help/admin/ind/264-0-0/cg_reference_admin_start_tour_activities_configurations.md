---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffd483639f33fb88be4c7a10f67324d7bead16f7495f4846dc4ecd4f31e77acb
title: Configurations for Start of Tour Activities (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_start_tour_activities_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_start_tour_activities_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f7ce8732451c511703352490cdcdf061d13f168db0c1e4fc9060be46921b6a6
description: Typically, check-out documents are integrated from the external systems as orders into the Consumer Goods Cloud desktop app. Consumer Goods Cloud ships out of the box all relevant templates for product check-out via the demo data upload in Static Resources.
products:
  - Consumer Goods
release: "264"
---
# Configurations for Start of Tour Activities (Enhanced Model)

Typically, check-out documents are integrated from the external systems as orders into the Consumer Goods Cloud desktop app. Consumer Goods Cloud ships out of the box all relevant templates for product check-out via the demo data upload in Static Resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

When you download the demo data, use templates such as Order Template, Order Item Template, and Inventory Transaction Template for the check-out process. The templates are prepoulated with key fields along with the all relevant fields for the template to perform a checkout without manually making these configurations. To customize these templates or create check-out templates, configure these key fields on the Consumer Goods Cloud desktop app along with the relevant fields required for that template.

## Product Check-Out Documents

To show the product check-out documents on the mobile app, make these configurations on the desktop app. Inventory documents such as product check-out documents are based on orders with a specific record type. Associate the tour with an order having:

- Product Check-out as the document type
- Truck Load as the record type
- Tour driver as the responsible user

## SKU Check-Out

To enable a tour driver to perform an SKU check-out on the Items page of a product check-out document on the Consumer Goods Cloud offline mobile app, modify these settings for the order template on the desktop app:

- Record type: Truck Load
- Document type: Product Check Out
- Mobility relevant: Yes
- Check-out type: SKU
- Item presetting policy: Prepopulated
- One order item template assigned and mark that as Main.
- Consider Modification Reason field in Order Template for the display of the Reason Type field on the Product Check Out page.
- Modification Reason field in the Order Item Template for the behavior of the Reason Type field on the Product Check Out page.

## Check-Out Summary

For the calculation and display of product prices on the product check-out document summary, ensure these settings for a product:

- Value: Product condition
- Product Price: Condition template
- Factory: Price type

## Considerations for Check-Out Summary

- Only the order items in a check-in document that have the Check in Qty or Expected Qty value that's greater than 0 are saved.
- Consumer Goods Cloud doesn’t support recalculation when you edit item quantities on the desktop app. The modified quantities are kept but recomputation doesn’t happen.
- The app calculates the total value based on a simple pricing mechanism and calculates the total value depending on the number of products. The value of each UoM is as per the UoM set as the Price Unit. To calculate the total amount, each UoM is converted to Price Unit UoM and multiplied by the value.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example In a check-out document, the product Dash Cranberry has 10 sales units and 20 consumer units, and the sales unit is marked as the Price Unit. 5 consumer units make 1 sales unit. The product condition value is $9.99. Hence, the total value is \[10 (Sales Unit)\*$9.99\] + \[20/5 (Consumer Unit)\*$99.9\], which is $99.90 + $39,96 = $139,98.

## Add Products to a Check-Out Document

To enable a tour driver to add products to a check-out document, make sure that the product:

- Is part of the start warehouse and is in the Active status
- Has at least one UoM with Is Order Unit as Yes
- Has State as Active
- Has Current Date between Delivery Valid From and Delivery Valid Thru
- Has Order Ability as Yes for the UoM

## Scan Products in a Check-Out Document

Make these configurations for product scan to happen in a product check-out document: 

- Barcode Scan Behavior in Order Template
- Scanning Increment in Order Item Template that determines the increment in quantity post each scan
- UoM Scan Behavior in Order Item Template:
    - If UoM Scan Behavior is set as Standard, the product scan applies to the UoM whose Is Order Unit is Yes
    - If UoM Scan Behavior is set as Current, the product scan applies to the UoM chosen in the UoM Scan Default Unit field
    - If UoM Scan Behavior is set as Barcode, scan for the exact UoM of a product
- UoM Scan Default Unit in Order Item Template
- The product
    - Is part of the start warehouse and is in the Active status
    - Has at least one UoM marked with Is Order Unit as Yes
    - Has state as Active
    - Has Current Date between Delivery Valid From and Delivery Valid Thru
    - Has Order Ability as Yes for the UoM

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note For a product with UoMs that have the same GTIN or multiple products that have the same GTIN, the product scan is applicable for all product UoMs that have Is Order Ability as Yes. The driver can then choose the UoM applicable for the scan.

## Signature and Release Check-Out Document

Configurations to be done for the signature and release process to happen for a product check-out document: 

- The release button is visible only if a Direct Approval Workflow and Signature Template are associated with an Order Template having the Creation Platform as Mobility and Mobility Relevant field as Yes.
- To sign and release a check-out document, associate a workflow with the order template.
- To configure the attributes and the flow for the signature process, use the Signature Template and Signature Flow Steps.

## Inventory Transaction Creation

To create inventory and inventory transactions for products in a check-out document that is released, make these configurations. The combination of the product with tour, vehicle, or user serves as an anchor for the creation of inventory and inventory transactions.

- In Object Manager, for the Order Template object, add the Vehicle and Tour picklist values to all inventory reference picklist fields. See [Add Picklist Values](https://help.salesforce.com/s/articleView?id=platform.fields_picklist_add_values.htm&type=5&language=en_US).
- Open the mobile picklist mapping extension for the inventory reference fields and save them once.
- In Order Template, set:
    - Consider Inventory as Yes.
    - Inventory Reference 1 (for example, as Tour). You can also set the inventory reference as Vehicle or Actual User, and create an inventory with only one inventory reference.
- In Order Item Template, create an Order Item Inventory Transaction with:
    - Used for Display as Yes
    - Inventory Control Template as Tour Inventory (Tour) in line with the inventory reference. If the inventory reference is Vehicle, select the Inventory Control Template as Tour Inventory (Vehicle) and similarly, select Tour Inventory (User) for the user.
- For the Inventory object, set the Record Type as Inventory.
- In Inventory Control Template, set:
    - Product Policy, and (Tour or Vehicle or User) Policy as One.
        
        An inventory and inventory transaction is created if this anchor combination doesn’t exist. If the anchor combination (Product and Tour) exists for an inventory, then no new inventory is created and the inventory transactions are added to the existing inventory.
    - Inventory Control Measure as Qty/Consumer Unit or Qty/Order Unit.
        
        This setting determines the product UoM for calculating the total amount in the inventory transaction.
- In Inventory Transaction Template, set:
    - Inventory Reference in correlation to the Inventory Reference in the Order Template.

## Other Configurations

When the start of the day tour activities are done on the mobile app by the tour driver, make sure that:

- The Completed Tour Activities field in Tour is marked as Yes when the driver explicitly completes the start of the tour activities on the mobile app.
- The Vehicle Details Reviewed field in Tour is marked as Yes after the tour driver confirms the vehicle details.

#### See Also

- [Create Tours from a Tour Template (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_tours_from_tourtemplate.htm&release=264.0.0&type=5 "Use Tours to create executable trips that are assigned to a specific day and user with tour-specific characteristics and configurations. You can create a van sales tour independently of a route.")
- [Set Up a Tour Template (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_setup_tour_template.htm&release=264.0.0&type=5 "Use Tour Templates to define the tour settings, vehicle check questions, security check questions, and allowed references (visits and documents) for various market tours.")
- [Consumer Goods Cloud Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_objects_236_custom_objects.htm)
- [Set Up Inventory Management for Retail Execution (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_inventory_management.htm&release=264.0.0&type=5 "Inventory management involves tracking the existing inventory or stock of products and managing the demands or orders on the stock efficiently. In the retail industry, requests or orders for stock are placed from stores to the manufacturer’s head office. The head office issues purchase orders to the vendors who ship the products to warehouses. The warehouses store and distribute the products to retail stores and wholesalers. The retail and wholesale stores sell the products directly to customers.")
- [Signature Management in Retail Execution (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_signature_management.htm&release=264.0.0&type=5 "Certain sales and delivery processes require signed confirmation between manufacturers and retailers. For example, a van driver requires a signature from the store manager to confirm a delivery. Signatures in BMP, GIF, or JPEG formats can be synced and printed in an invoice.")
- [Create an Order Item Template (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_order_item_template.htm&release=264.0.0&type=5 "Order item templates define how products are handled in an order.")
- [Create a Retail Execution Order Template (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_order_template.htm&release=264.0.0&type=5 "Create a Consumer Goods Cloud order template to define order characteristics and control the behavior of the offline mobile app at the point of ordering.")