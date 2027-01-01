---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f449079b76ba26716b57c79d5752b9db6dd745bdcb7b63248e7846150ff3f6af
title: Product Attributes in EPC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_product_attributes_in_epc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_product_attributes_in_epc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ed3d85534499cc8d96698e79254065653ff4e38223e871136feecb5ec7a1f35
description: Product attributes define product characteristics and can be categorized. You can use attributes to filter products. Pricing is based on product attributes.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product Attributes in EPC

Product attributes define product characteristics and can be categorized. You can use attributes to filter products. Pricing is based on product attributes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

In ​Salesforce Industries Communications, Media, and Energy Summer '17, use the EPC Product Console to create attributes. For more information, see [Create Products in Vlocity Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_products_in_the_product_console.htm&release=264.0.0&type=5 "With EPC, you can create an offering to sell to customers, such as an iPhone 11. Before creating an offering, you must create other entities, such as object types, attributes, and product specifications. You can then create bundled offerings and set pricing.").

The Product object is extended to support product attributes. Attributes are organized using attribute categories. Product attributes define product specifications. For example, a phone might come in four different colors, three different sizes, and so on. You define attribute categories, such as color and size, to accommodate these options. Using product attributes, you can filter products to display only those available to a specific customer. You can also base pricing on product attributes.

Products can be categorized and filtered by custom attributes. The product administrator can add these attributes to the products in a price book. All product records support attributes. Product attributes can be filterable and configurable.

- If a product attribute is filterable, you can use it as a filter in the Opportunity Manager, Order Manager, or Quote Manager.
- If a product attribute is configurable, the user can configure the attribute after adding the product to the cart.

Pricing can depend on rules based on attributes. The attributes drive the pricing. You can offer a product with pricing based on its attributes. For example, you can offer broadband Internet service at different prices for 50 Mbps, 100 Mbps, and so on. You can also define rules that specify one price for a product by itself, but a different price when the Product is part of a bundle.

When searching for products in the CPQ user interface, you can filter the product list based on the product attributes that have been applied. When you add a product to your cart, you can click the product in the cart to configure the item attributes.

Attributes are flexible. There are no limits to the number of attributes a product can have. Each attribute corresponds to one field. Using attributes avoids some performance, search, and security issues. Pre- and post-processing steps can use attributes.

The image shows how attributes are shown in Order Management.

![Product attributes are listed under Filter on the Order Management page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_ordermanager_attributes.jpg)

You can use attributes to configure products before or after they have been added to the cart.

![On the Configure Product page, Internet and Router attributes are listed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_configureproduct_attributes.jpg)

- **[Attribute Data Types](https://help.salesforce.com/s/articleView?id=ind.v_admin_attribute_data_types_25326.htm&release=264.0.0&type=5)**  
    Vlocity uses different data types for attributes and picklists used in attributes.