---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29d34dd2d08c3fe4d723ec16b34cbf77bc29f387bb4224b8f4f474ab3b7fea84
title: Omniscripts Range Element (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscripts_range_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_range_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb988da5aedc0c8654a94a2ac8eca88592d49dd1ba8d8a61853053fb852d5971
description: For the managed package runtime, enables users to select a number from a specified range by adding the Range element to your Omniscript. Specify the increment values and use both dynamic and static values to define the minimum and maximum values for the range.
products:
  - Omnistudio
release: "264"
---
# Omniscripts Range Element (Managed Package)

For the managed package runtime, enables users to select a number from a specified range by adding the Range element to your Omniscript. Specify the increment values and use both dynamic and static values to define the minimum and maximum values for the range.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Drag a **Range** element from the Build panel onto the canvas.
2. In the Properties panel, give the element a name in the **Name** field.
3. In **Field Label**, enter a label visible to the user.
4. In **Step**, enter an increment value of the input range. For example, enter 2 so the user can select 2, 4, 6, 8, and 10 from a range of 2 to 10, or 4.5, 6.5, 8.5, and 10.5 from a range of 4.5 to 10.5. Default Step is 1.
5. To create a selectable range configure the following properties:
    
    - **Minimum Value**: Sets the lowest selectable number in the range.
    - **Maximum Value**: Sets the highest selectable number in the range.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Both fields accept dynamic and static values. Dynamic values are set using merge fields. For example, to use a Number element value, whose element name is **Number1**, to dynamically set your minimum or maximum value, enter %Number1%. Acceptable static values include whole, negative, and decimal numbers, such as 1, \-5, and .5.
6. (Optional) For additional properties, see [Common Omniscript Element Properties Definitions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_common_omniscript_element_properties_definitions.htm&release=264.0.0&type=5 "For the managed package runtime, each element also includes an extensible Property set that's specific to the type of element. Use the Properties pane on the Designer to edit these properties. Some common element properties aren’t available in certain elements.").

- **[Range Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_range_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Range properties are configurable from the Properties panel when you select a Range element. With the Range element, enable users to enter an email address in your Omniscript.