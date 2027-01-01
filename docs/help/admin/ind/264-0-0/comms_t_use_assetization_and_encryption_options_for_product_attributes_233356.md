---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b1c905b2c83f9d212871b348f6eb01cbaade78e37e836b6ec26e470a685da9c
title: Use Assetization and Encryption Options for Product Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_use_assetization_and_encryption_options_for_product_attributes_233356.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_use_assetization_and_encryption_options_for_product_attributes_233356.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abceeba6869266e7fd8dd86e8e09a2eb7dbf1ad97023b11db445eaf8dc76a842
description: You can set a technical product attribute as "not assetizable" so that Order Management does not store Personally Identifiable Information (PII) in OM internal technical inventory (or anywhere else on a permanent basis).
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Use Assetization and Encryption Options for Product Attributes

You can set a technical product attribute as "not assetizable" so that Order Management does not store Personally Identifiable Information (PII) in OM internal technical inventory (or anywhere else on a permanent basis).

If both the Is Encrypted and Not Assetizable flags are selected, the attribute is encrypted on the order but not stored with the inventory items. If you set the Is Encrypted flag to on, and Is Not Assetizable to Off, you will see the attribute in the technical inventory, but the attribute is encrypted. For more information, see [Partial Assetization of Product Attributes](https://help.salesforce.com/s/articleView?id=ind.comms_t_partial_assetization_of_product_attributes_233335.htm&release=264.0.0&type=5 "You can set a technical product attribute as \"not assetizable\" so that Order Management doesn't store Personally Identifiable Information (PII) in OM internal technical inventory. In fact, OM doesn't store that information permanently at all.").

To use the assetization and encryption options for product attributes:

1. Click the + tab, then click Vlocity Attributes. Attributes are grouped into categories to make it easier to assign them to products, so you can assign the whole category to a product, such as mobile attributes for a mobile plan.
    
    ![Vlocity Attribute example: Product Attribute 2.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_prod_attribs.png)
2. Click an attribute, for example, Product Attribute 2, to see if Encrypted and Not Assetizable are set:
    
    - **Is Encrypted**: You can encrypt an attribute, such as a credit card, social security number, or address.
    - **Not Assetizeable**: Saves the product but not this particular attribute, such as password, because this attribute will not be needed again. If you do not click the Not Assetizable checkbox, then those attributes are seen on the inventories. This setting only affects the assetization of new attributes. If you switch it on for existing attributes, it will not erase those attributes from the existing inventory.
    
    If both are selected, the attribute is encrypted on the order but not stored with the inventory items. If you set the Is Encrypted flag to on, and Is Not Assetizable to Off, you will see the attribute in the technical inventory, but the attribute is encrypted.