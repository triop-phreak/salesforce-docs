---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 258a2217eb3dba2df7219824bea48a080aab98ff21729d93b3e858ae80b98985
title: Edit Block (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_edit_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_edit_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 964725d26aaebce0e0642fed550c50db4e99297e8dd30137632e646a4de7fb87
description: For the managed package runtime, create, edit, and delete multiple Salesforce or external records on one page by using an Edit Block. For example, if you're collecting an Account's Contact information, you can add an Edit Block to your Omniscript to enable users to add a record for each Contact.
products:
  - Omnistudio
release: "264"
---
# Edit Block (Managed Package)

For the managed package runtime, create, edit, and delete multiple Salesforce or external records on one page by using an Edit Block. For example, if you're collecting an Account's Contact information, you can add an Edit Block to your Omniscript to enable users to add a record for each Contact.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## What's Next

Select an Edit Mode and configure the Edit Block to display elements.

- **[Add Inputs to an Edit Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_inputs_to_an_edit_block.htm&release=264.0.0&type=5)**  
    For the managed package runtime, when you create or edit multiple records in an Edit Block, you edit the fields in those records by entering data into Input elements. For example, editing Contact records requires Input elements for fields such as Name and Phone.
- **[Configure an Edit Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_an_edit_block.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Edit Blocks enable a user to add and edit multiple entries in a single array. For example, you can use an Edit Block to list and edit an Account's list of Contacts. Edit Blocks are repeatable blocks by default. You can prefill repeatable blocks with data by using an array format.
- **[Add, Edit, and Delete Records with Edit Block Actions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_addeditand_delete_records_with_edit_block_actions.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to add, edit, and delete records by using Edit Block's default remote actions. Add custom functionality by configuring additional actions.
- **[Display Sprites in an Edit Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_display_sprites_in_edit_block.htm&release=264.0.0&type=5)**  
    For the managed package runtime, display Sprites to indicate information about an Edit Block record entry using the **Default Svg Sprite** and **Default Svg Icon** properties. For example, a User icon can indicate if the entry is a Contact record. Omnistudio supports the Lightning Design System icons. To dynamically display different sprites, map values of the **SVG Controlling Element** to SLDS icons in the **SVG Controlling Element Map**.
- **[Set a Select Mode in Edit Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_a_select_mode_in_edit_block.htm&release=264.0.0&type=5)**  
    For the managed package runtime, select modes enable users to change an Edit Block entry's boolean value in the data JSON by clicking on Edit Block entries.
- **[Work with Formulas in Edit Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_work_with_formulas_in_edit_block.htm&release=264.0.0&type=5)**  
    For the managed package runtime, perform equations and combine strings by using Formula Elements. Place formulas within an Edit Block to access element values within a specific Edit Block entry.
- **[Override an Edit Block LWC (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_override_an_edit_block_lwc.htm&release=264.0.0&type=5)**  
    For the managed package runtime, apply custom code to an Edit Block by extending and overriding the Edit Block's lightning web components. Edit Blocks contain up to three LWC override fields based on the Edit Block's Edit mode.
- **[Edit Block Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_edit_block_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, this section contains information on the Edit Block properties.

#### See Also

- [Access to Data Within and Outside a Repeatable Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_evaluating_elements_in_repeatable_blocks.htm&release=264.0.0&type=5 "For the managed package runtime, suppose you place an element in a repeatable block (a Block or an Edit Block) and you want to access data that is calculated in a different element. The method that you use to access the data depends on whether the element containing the data is within or outside the same repeatable block in the Omniscript. Review guidelines and examples for the Formula element and for the Select element, which is used to add a dependent picklist to an Omniscript.")