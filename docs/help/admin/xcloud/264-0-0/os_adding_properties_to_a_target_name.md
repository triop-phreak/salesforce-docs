---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cffd6a026b747c593117042e710a4d4b22933b0e6f8ac0684a531ee19a548a36
title: Adding Properties to a Target Name (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_adding_properties_to_a_target_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_adding_properties_to_a_target_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6e99de3a1589822beeabe8c82afb2626b5b3fa01a480a086d2ca7beaaba6bda
description: "For the managed package runtime, to add a property to a Target Name:"
products:
  - Omnistudio
release: "264"
---
# Adding Properties to a Target Name (Managed Package)

For the managed package runtime, to add a property to a **Target Name**:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Click the pencil icon.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/target_name_pencil_icon.png)
2. Click the **+** icon next to **Add Properties**.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/add_properties_icon.png)
3. In the **Select Property Type (Required)** field, to specify the property data type, select **Integer**, **String**, or **Boolean**.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/show_xml_interface_property_type.png)
4. In the **Attributes Added** section, enter a variable name for the **name** attribute, such as debug. The **name** attribute is required for each property.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/show_xml_interface_name_attribute.png)
5. Select additional attributes to add to your property from the **Attributes** dropdown list. See [Configuration File Tags](https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_configuration_tags) for descriptions of each available attribute.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/show_xml_interface_attributes_dropdown.png)
6. Enter a value for each additional attribute.
7. (Optional) If your **Target Name** is RecordPage, click into the **Object** field to select an object from the picklist.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/add_properties_recordpage_target_name.png)
8. Click **Save**.

- **[Edit or Delete a Target Name Property (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_properties_to_a_target_name_1.htm&release=264.0.0&type=5)**  
    For the managed package runtime, edit or delete an existing property for a Target Name.
- **[Remove an Attribute from a Target Name Property (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_properties_to_a_target_name_2.htm&release=264.0.0&type=5)**  
    For the managed package runtime, remove an attribute from an existing property of a Target Name.