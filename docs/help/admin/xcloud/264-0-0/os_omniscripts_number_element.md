---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 281be5e86b3144d620a4fe057289871a54eb7ff7e2fbf9e341f9d11390fadd0c
title: Omniscripts Number Element (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscripts_number_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_number_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4476a86f2700ce70b9a4879915403235114c1045bec7a12706ba92feae7f40a0
description: For the managed package runtime, enable users to enter a number by adding the Number element to your Omniscript. Limit what the user can enter by setting a mask.
products:
  - Omnistudio
release: "264"
---
# Omniscripts Number Element (Managed Package)

For the managed package runtime, enable users to enter a number by adding the Number element to your Omniscript. Limit what the user can enter by setting a mask.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Drag a **Number** element from the Build panel onto the canvas.
2. In the Properties panel, give the element a name in the **Name** field.
3. In **Field Label**, enter a label visible to the user.
4. In **Mask**, set the allowable format the user can enter. See [JavaScript Number Formatter](https://mottie.github.io/javascript-number-formatter/).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    The # symbol and the integers 1-9 represent a digit in the field. You can separate the integers by using commas and a single decimal. The decimal is only applied if a user enters it into the field. For example, the mask ###,###.## transforms an input of 123456.78 into 123,456.78.
    
    Enter a + or - symbol to return a positive or negative integer. A + or - symbol in the Mask property is ignored.
5. (Optional) For **Validation Options** and other additional properties, see [Common Omniscript Element Properties Definitions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_common_omniscript_element_properties_definitions.htm&release=264.0.0&type=5 "For the managed package runtime, each element also includes an extensible Property set that's specific to the type of element. Use the Properties pane on the Designer to edit these properties. Some common element properties aren’t available in certain elements.").