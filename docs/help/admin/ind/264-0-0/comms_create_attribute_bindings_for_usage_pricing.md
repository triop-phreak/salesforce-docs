---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 773f09ec24be4e5f126c7c6e648c8dbf71abadbb67696a7ddb2a5f5d43eb4e98
title: Create Attribute Bindings for Usage Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_attribute_bindings_for_usage_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_attribute_bindings_for_usage_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88a8540ab55ec93943b4171152490c026bb0303580c31832c093272cde4ea0e7
description: In a unit rate cost component, the Usage Price Total field value is the Usage Price field value multiplied by the Usage Quantity field value. Making an attribute editable in Industries Cart is much easier than making a field editable. Therefore, to set the Usage Quantity value from within Industries Cart, creating an attribute binding is strongly recommended.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Attribute Bindings for Usage Pricing

In a unit rate cost component, the Usage Price Total field value is the Usage Price field value multiplied by the Usage Quantity field value. Making an attribute editable in Industries Cart is much easier than making a field editable. Therefore, to set the Usage Quantity value from within Industries Cart, creating an attribute binding is strongly recommended.

If you are using [dynamic usage pricing](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_dynamic_usage_quantity.htm&release=264.0.0&type=5 "You can source the estimated usage quantity of a service at a service point, premises, subscriber, or service account from various custom fields. A calculation matrix identifies the custom field based on different criteria. You can configure the system to calculate usage pricing for a service based on the usage quantity recorded in the custom field identified in the calculation matrix.  "), you don't need to create these attribute bindings, because a calculation matrix determines how the Usage Quantity field is set.

1. Switch to Salesforce Classic.
2. Create an attribute. For example:
    
    ![Usage Attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/usageattr.png)
3. Add the attribute to an object type for a unit rate cost component. For example:
    
    ![Layout Management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/usageattrobjtype.png)
4. On the Vlocity Object or Object Type tab, set the **Object API Name** to OrderItem, which is the object to which the attribute binds in Industries Cart.
    
    ![Object Type Detail](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/usageqty.png)
5. Bind the attribute to the UsageQuantity\_\_c field. For example:
    
    ![UsageQty](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/attrbind.png)
6. You can then edit the attribute value in Industries Cart when you select the **Configure** option for a line item. For example:
    
    ![Configuring a unit rate in a commodity product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/configureproductenergy.png)

See Also:

- [Define Attributes in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_define_attributes_in_the_product_designer.htm&language=en_US)
- [Create Object Types in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_object_types_in_the_product_designer.htm&language=en_US)
- [Configuring a Product from the Industries CPQ Cart](https://help.salesforce.com/s/articleView?id=ind.comms_configuring_a_product_from_the_industries_cpq_cart.htm&language=en_US)
- [Set Up Dynamic Usage Quantity](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_dynamic_usage_quantity.htm&language=en_US)