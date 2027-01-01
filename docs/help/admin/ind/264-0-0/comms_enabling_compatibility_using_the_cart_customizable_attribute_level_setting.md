---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: face2443b7f4ede0107dd04e4d8a30801efb7f15c537fe489de03333981c520f
title: Enabling Compatibility Using the Cart Customizable Attribute Level Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enabling_compatibility_using_the_cart_customizable_attribute_level_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enabling_compatibility_using_the_cart_customizable_attribute_level_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cae91e1ca9dccf2a453f3e32a6731d576364f0cbf394eb4dce40c356b0499d25
description: In ​Salesforce Industries Communications, Media, and Energy Summer '17, the Industries Cart UI introduces an enhancement that changes how the Industries Cart determines which attributes are configurable in the cart. However, to enable customers to choose when to switch to the new behavior, the Cart Customizable Attribute Level custom setting is provided to enable compatibility with prior releases.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enabling Compatibility Using the Cart Customizable Attribute Level Setting

In ​Salesforce Industries Communications, Media, and Energy Summer '17, the Industries Cart UI introduces an enhancement that changes how the Industries Cart determines which attributes are configurable in the cart. However, to enable customers to choose when to switch to the new behavior, the **Cart Customizable Attribute Level** custom setting is provided to enable compatibility with prior releases.

- For compatibility with ​Salesforce Industries Communications, Media, and Energy Spring '17, set the **Cart Customizable Attribute Level** custom setting to **Attribute**.
- When you are ready to switch to the new, enhanced Industries Cart behavior, set the **Cart Customizable Attribute Level** custom setting to **Product Attribute**. You could also delete the custom setting.

When installing the ​Salesforce Industries Communications, Media, and Energy Summer '17 package for the first time, the **Cart Customizable Attribute Level** custom setting is added and set to **Product Attribute**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

In future releases, the **Cart Customizable Attribute Level** setting may not be installed, because the absence of the setting enables the new behavior.

When upgrading the CME package from Vlocity CMT Spring '17 to ​Salesforce Industries Communications, Media, and Energy Summer '17, Vlocity automatically adds the **Cart Customizable Attribute Level** custom setting and sets it to Attribute. The Industries Cart behavior does not change. When upgrading, confirm that the custom setting has been added. On the Vlocity CMT Administration tab, click CPQ Configuration Setup. The **Cart Customizable Attribute Level** should be listed.

If it does not appear, you must add it. For more information, see [Add CPQ Configuration Setup Settings](https://help.salesforce.com/s/articleView?id=ind.comms_adding_cpq_configuration_setup_custom_settings.htm&release=264.0.0&type=5 "You can add custom settings on the CMT Administration tab's CPQ Configuration Setup page."). You can remove it later.

![The Cart Customizable Attribute Level setting in CPQ Configuration Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadministration_cpqconfig_cartcustomizableattributelevel.jpg)

In Vlocity CMT Spring '17 (V15), the product attribute **Read-Only** behavior setting controls whether the attribute is configurable in quotes and orders in Industries Cart.

In ​Salesforce Industries Communications, Media, and Energy Summer '17, both the **Read-Only** behavior setting and the **Run-time Configurable** behavior setting control whether the attribute is configurable. This enhancement provides better control over customizing product attributes.

The **Read-Only** and **Run-time Configurable** settings appear when configuring individual product attributes.

**Vlocity Product Console, Attribute Metadata, Behavior Settings**

![The ​Read-Only​ and ​Run-time Configurable​ settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_productconsole_attribute_behavior.jpg)

If the **Run-time Configurable** setting is false, the value is fixed at design time. Users cannot configure the attribute in quotes and orders regardless of how the Read Only setting is set.

If the **Run-time Configurable** setting is true, the value is not fixed. Whether users can configure the attribute value in quotes and orders depends on how the Read Only setting is set.

- If the **Read Only** setting is false, users can directly edit the attribute value during order capture.
- If the **Read Only** setting is true, users cannot directly edit the attribute value during order capture. Instead, the value might be set at order capture through an API call, calculation, or process, such as a process to assign an IMSI value to a new mobile plan.

Customers upgrading from Vlocity Spring '17 (V15) who are using Industries Cart will likely have many products with the **Read Only** setting false, and the **Run-time Configurable** setting false. If the **Cart Customizable Attribute Level** setting is not set to **Attribute**, these attributes become read-only for all components in Industries Cart.

By default, upgrading customers have the **Cart Customizable Attribute Level** setting set to **Attribute** for compatibility with Vlocity CMT Spring '17. Vlocity strongly recommends that customers enable the enhanced control over attribute customization by changing the **Run-time Configurable** setting to true for all product attributes outside of the production org. Then, set the **Cart Customizable Attribute Level** setting to **Product Attribute**. Test that all components are functioning as expected in Industries Cart. When the testing is successful, push the product attribute changes and the new **Cart Customizable Attribute Level** setting to production. At that time, you can remove the **Cart Customizable Attribute Level** setting.

The **Run-time Configurable** setting in the EPC Product Console is the same as the Customizable setting through the Salesforce Product record pages. On the Salesforce Product record pages, the Customizable setting was originally used only to enable the additional Picklist data type for a product attribute. The Customizable setting continues to behave that way in the Salesforce Product record pages, but also takes on the new ​Salesforce Industries Communications, Media, and Energy Summer '17 functionality as well.

**Product Record Detail Page, Product Attributes, Customizable Setting**

![The Customizable settings in the cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_productattributes_customizable.jpg)