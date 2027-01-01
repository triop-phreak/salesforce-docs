---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35bf417025f4809461114a33fdf784b16bccbecd03eddd7de12d2a58d7115481
title: Adding Elements to a Step (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_adding_elements_to_a_step.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_adding_elements_to_a_step.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f454f31c9fef082f14b952901abe241c379b2cc7f82a202aa51e036d8a985caf
description: For the managed package runtime, after creating the structure of an Omniscript, drag the desired elements into the structure.
products:
  - Omnistudio
release: "264"
---
# Adding Elements to a Step (Managed Package)

For the managed package runtime, after creating the structure of an Omniscript, drag the desired elements into the structure.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

You must nest input elements in [Steps](https://help.salesforce.com/s/articleView?id=xcloud.os_steps.htm&release=264.0.0&type=5 "For the managed package runtime, each Step element in an Omniscript presents a page to the user that prompts for input or displays information. For navigation, all Steps except the first have a Next button, and all except the last have a Previous button.") or [Blocks](https://help.salesforce.com/s/articleView?id=xcloud.os_block.htm&release=264.0.0&type=5 "For the managed package runtime, combine logical groups of elements in an Omniscript Step using a Block element."). Action elements render as a button when placed in a Step or Block, and run remotely if placed between steps. For more details on action elements, see [Omniscript Action Elements Reference.](https://help.salesforce.com/s/articleView?id=xcloud.os_common_action_element_properties.htm&release=264.0.0&type=5 "For the managed package runtime, Action elements can be either rendered as a button when placed in a Step or Block or run remotely if placed between steps. In either case, you can specify a redirect page, where the user can proceed to the next Step or Action, or if a button, back to the source Step.") To avoid performance issues, limit the number of elements in each block or step to less than 50.

To add an element to an Omniscript:

1. Drag an element from the **Available Components** section to the script structure.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/add_element_to_omniscript_designer.gif)
2. Edit the element properties. Properties vary depending on the element type. Refer to [Common Omniscript Element Properties Definitions](https://help.salesforce.com/s/articleView?id=xcloud.os_common_omniscript_element_properties_definitions.htm&release=264.0.0&type=5 "For the managed package runtime, each element also includes an extensible Property set that's specific to the type of element. Use the Properties pane on the Designer to edit these properties. Some common element properties aren’t available in certain elements.") for a list of the most common properties.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Each row on an Omniscript can have a total Control Width of 12. For example, three elements that reside on the same row can each have a Control Width of 4, or two elements can have a Control Width of 3 and one a Control Width of 6.