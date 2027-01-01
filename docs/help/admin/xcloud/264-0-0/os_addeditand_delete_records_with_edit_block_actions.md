---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d30093424afa897116119d15fbca753c7f65e508a273ff889ee17bbe89259083
title: Add, Edit, and Delete Records with Edit Block Actions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_addeditand_delete_records_with_edit_block_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_addeditand_delete_records_with_edit_block_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67c93798b9e22289b2dfd8725131f4dabaeffbc858dfa05703350540b2a9fef1
description: For the managed package runtime, enable users to add, edit, and delete records by using Edit Block's default remote actions. Add custom functionality by configuring additional actions.
products:
  - Omnistudio
release: "264"
---
# Add, Edit, and Delete Records with Edit Block Actions (Managed Package)

For the managed package runtime, enable users to add, edit, and delete records by using Edit Block's default remote actions. Add custom functionality by configuring additional actions.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Edit Block supports these Actions:

- HTTP Action
- Integration Procedure Action
- Remote Action

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Word wrap isn't supported in an Edit Block.

- **[Creating, Editing, and Deleting Records with Default Actions and sObject Mapping (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_creatingeditingand_deleting_records_with_default_actions_and_sobject_mapping.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add sObject Mapping functionality by adding Remote Actions to the Edit Block for each option you want to make available to the User. These Remote actions will access Apex classes built for the Edit Block and the sObject Mapping tool. The Default Actions use the sObject mapping property to determine how the entries map to an sObject.
- **[Adding Custom Actions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_custom_actions_edit_block.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add custom actions to include additional functionality in your Edit Block.
- **[Adding Global Actions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_global_actions_edit_block.htm&release=264.0.0&type=5)**  
    For the managed package runtime, run Actions on the entire JSON for the Edit Block by adding global actions. Global actions display outside of the Edit Block entries.