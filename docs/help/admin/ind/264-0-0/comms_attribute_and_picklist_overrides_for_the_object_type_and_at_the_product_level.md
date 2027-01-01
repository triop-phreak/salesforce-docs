---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee4c91ed3bb54dfe8b58215348703be7b4fad9529d80384f266b3e1a0846c033
title: Attribute and Picklist Overrides for the Object Type and at the Product Level
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_attribute_and_picklist_overrides_for_the_object_type_and_at_the_product_level.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_attribute_and_picklist_overrides_for_the_object_type_and_at_the_product_level.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc875e357b305858428ea1e6761252b67ccced2b43f7bbdb179d1542b10488ad
description: An attribute can be associated with a picklist that has possible values for the attribute. You can set the default value of an attribute. When you associate the attribute with an object type, child object types and products inherit the attribute but can override it.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Attribute and Picklist Overrides for the Object Type and at the Product Level

An attribute can be associated with a picklist that has possible values for the attribute. You can set the default value of an attribute. When you associate the attribute with an object type, child object types and products inherit the attribute but can override it.

In summary, you are copying the attribute, which inherits the properties of the original attribute, then modifying those properties.

At the object type level, you can also change or replace the Picklist Display Type and configure the attribute behaviors.

At the product level, you can only change the attribute value for a product that was created from the object type. For an attribute that uses a picklist, you can select a different value, but you cannot change or replace the picklist itself.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Ensure that the Has Rule flag is enabled for each attribute that has a rule. If the flag isn’t enabled for an attribute, the runtime user interface bypasses the required APIs and the rule doesn’t apply to the attribute. You can enable the Has Rule flag from Vlocity Product Designer. For more information, see [Enable the Has Rule flag.](https://help.salesforce.com/s/articleView?id=ind.comms_attribute_and_picklist_overrides_for_the_object_type_and_at_the_product_level.htm&release=264.0.0&type=5 "Learn how to enable the Has Rule flag.")

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example: Download Speed

As an example, you may have an object type to which you have added an attribute for Download Speed. The attribute is associated with a picklist named Download Speed.

![Product Object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/upc_attrvalue_dt.png)

The default value for Download Speed is initially 25 MB, but you can change it, for example, to 50 MB.

![Residential Internet](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/upc_attrvalue_rt.png)

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example: Usage Attribute

As an example, you may have an object type to which you have added a Usage Attribute for a consumption estimate.

![Object type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/usageattrobjtype.png)

The default value for the Usage Attribute is initially null, but you can change it, for example, to 191.

![Unit Rate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/usageattrproduct.png)

## Enable the Has Rule Flag

Learn how to enable the Has Rule flag.

Enable the Has Rule flag for each attribute that has a rule to ensure that the rule applies to the attribute. You can enable the flag from Vlocity Product Designer either by using the Object and Object Types page or by using the Details tab in the Products page.

To enable the Has Rule flag from the Vlocity Objects and Object Types page:

- From Vlocity Product Designer, select **Vlocity Objects and Object Types.**
- From List Views, select a list view, and then click an object or object type.
- Go to Layout Management.
- From the Additional Properties section, select the relevant attribute, and then select **Has Rule**.
    
    ![Enable Has Rule from Object and Object Types](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/from_object_and_object_types.png)

To enable the Has Rule flag from the Details tab in the Products page:

- From Vlocity Product Designer, select **Products**.
- From List Views, select a list view, and then click a product.
- Go to the Details tab.
- From the ADDITIONAL PROPERTIES section, select the attribute, and then, in the OVERRIDABLE BEHAVIOR section, select **Has Rule**.
    
    ![Enable Has Rule from Product Details tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/from_product_details.png)