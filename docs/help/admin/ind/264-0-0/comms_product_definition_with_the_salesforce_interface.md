---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a3ce1b2db224d40fa389ec7b00621e0e4769066a7f81ee027b1548ce682dfa6
title: Product Definition with the Salesforce Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_product_definition_with_the_salesforce_interface.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_product_definition_with_the_salesforce_interface.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15e3d258873374d8ea35072d543ae4c9df0f598a1ee715ca93c978c84a80782f
description: A new product must have a description and usually includes attributes. You can exclude and update fields and attributes. A new product may also be a part of a product family. You define the product relationships and product and group cardinality. Decide if the product or offer is a line item. For example, you may want to offer individual television channels, but you don’t want each to be available as a separate line item. You can create order line items that are not necessarily individual assets.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product Definition with the Salesforce Interface

A new product must have a description and usually includes attributes. You can exclude and update fields and attributes. A new product may also be a part of a product family. You define the product relationships and product and group cardinality. Decide if the product or offer is a line item. For example, you may want to offer individual television channels, but you don’t want each to be available as a separate line item. You can create order line items that are not necessarily individual assets.

To set up a new product in ​Salesforce Industries Communications, Media, and Energy, start with your company's model of what a product is. You're likely to load several products into ​Salesforce Industries Communications, Media, and Energy at once. In some cases it may be possible to import or integrate your existing product catalog. You probably have a core set of picklist values and attributes that are reusable and are used over a variety of products and offers. After you have loaded the existing products into Vlocity, you must create new products and offers as your inventory expands.

When creating products, you start by creating attribute categories. Use product attributes to differentiate products instead of creating a separate product for each configuration. You can also price products based on attributes. For more information about attributes, see [Product Attributes Overview](https://help.salesforce.com/s/articleView?id=ind.comms_product_attributes_in_epc.htm&release=264.0.0&type=5 "Product attributes define product characteristics and can be categorized. You can use attributes to filter products. Pricing is based on product attributes.").

There is one instance of every product. You configure products by selecting attributes. Attributes drive provisioning and pricing. Users and administrators can select attributes, or external systems can populate attributes.

Rules determine what’s available. There are hard and soft rules. With a hard rule, if a product is not available, it is not displayed. With a soft rule, if a product is not available, it is displayed, but cannot be selected. Rules run when the cart changes. Products that aren't sold, such as services and resources, can be included to help with provisioning, but they're not selectable. For more information about rules, see [Set Up Rules and Entity Filters](https://help.salesforce.com/s/articleView?id=ind.comms_advanced_rules_framework.htm&release=264.0.0&type=5 "Advanced Rules Framework allows you to design sophisticated natural language criteria along with customizable interfaces to ensure the right products are available to eligible customers at the right price in the right configuration. Advanced Rules determine which products and under what circumstances they apply using Entity Filters, and they are built using Rule Builder. You can use Advanced Rules to create rules that depend on context, product attributes, and multiple criteria.").

Vlocity supports product bundles. You can create a bundle that includes multiple phone choices, then create a rule to specify that there must be a minimum of one and a maximum of one. Child group cardinality specifies the minimum and maximum child products in a bundle. Bundles can also override cardinality, price, and attributes. The following is a sample bundle:

Sample Bundle

- Product (offer) = Internet 50 Mbps, SLA Best Effort, Router, 4 IP
- Product (specification) = Copper VDSL, SLA B, Cisco modern model, IP address
- Internet speed can be upgraded to 100 Mbps and 500 Mbps

Every product must be in the default price book.

- **[Add an Image to a Product](https://help.salesforce.com/s/articleView?id=ind.comms_add_an_image_to_a_product.htm&release=264.0.0&type=5)**  
    You can upload files for an offering or specification, including images and documents. Previews of images and videos are shown in the Details tab for a product.
- **[Associate a Product with a Price Book](https://help.salesforce.com/s/articleView?id=ind.comms_associate_a_product_with_a_price_book.htm&release=264.0.0&type=5)**  
    Products must be associated with a price book.
- **[Configure Attributes and Fields for an Object Type](https://help.salesforce.com/s/articleView?id=ind.comms_configure_attributes_and_fields_for_an_object_type.htm&release=264.0.0&type=5)**  
    Attributes and fields you assign to the Base Object object type are later inherited by the child object types that you create. You can only assign attributes and fields that you have previously created.
- **[Add Product Child Items to a Product](https://help.salesforce.com/s/articleView?id=ind.comms_add_product_child_items_to_a_product.htm&release=264.0.0&type=5)**  
    Product child items (PCIs) are products associated with a bundle of products or services. A product can have one or more PCIs. Add PCIs by editing the Product record detail page. Every product contains a root PCI that defines the minimum and maximum number of child items for the root, or parent, product.
- **[Cardinality of Child Products in a Bundle](https://help.salesforce.com/s/articleView?id=ind.comms_cardinality_of_child_products_in_a_bundle.htm&release=264.0.0&type=5)**  
    For each child item in a bundle, there is a minimum and a maximum quantity, as well as the default quantity. When creating a bundle, a product administrator sets up these cardinality values.
- **[Add Multiple Price Types for a Product](https://help.salesforce.com/s/articleView?id=ind.comms_add_multiple_price_types_for_a_product.htm&release=264.0.0&type=5)**  
    Salesforce Industries Communications, Media, and Energy supports multiple price types for Products in a Price Book, including Recurring Price and Overage Charge. After a Product has been added to a Price Book, you can add these and other price types for that Product.
- **[Update Products Designed in Aloha to Use the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_update_products_designed_in_aloha_to_use_the_product_console.htm&release=264.0.0&type=5)**  
    The IsConfigurable\_\_c flag was used differently in the Aloha interface than it is used in Product Console. To update the flag to manage products in the Vlocity Product Console, you must run the UpdateAttributeConfigurableBatchJob. The input includes a date/time. All attribute assignments created before that date are updated.
- **[Product Attributes in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_product_attributes_in_epc.htm&release=264.0.0&type=5)**  
    Product attributes define product characteristics and can be categorized. You can use attributes to filter products. Pricing is based on product attributes.