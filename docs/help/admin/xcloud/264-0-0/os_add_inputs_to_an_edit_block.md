---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9cdc5296f90e0b863a727aefd77c41a892cbdbfab2e7fa319124c42fac69ff3
title: Add Inputs to an Edit Block (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_inputs_to_an_edit_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_inputs_to_an_edit_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d52129c3e45fea9f04402712b6b50a1582c242ba4aa5a50914237fde73072c59
description: For the managed package runtime, when you create or edit multiple records in an Edit Block, you edit the fields in those records by entering data into Input elements. For example, editing Contact records requires Input elements for fields such as Name and Phone.
products:
  - Omnistudio
release: "264"
---
# Add Inputs to an Edit Block (Managed Package)

For the managed package runtime, when you create or edit multiple records in an Edit Block, you edit the fields in those records by entering data into Input elements. For example, editing Contact records requires Input elements for fields such as Name and Phone.

You can add other types of elements to an Edit Block, such as Formulas and Actions. For a complete list, see

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Compatible Elements in [Configure an Edit Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_an_edit_block.htm&release=264.0.0&type=5 "For the managed package runtime, Edit Blocks enable a user to add and edit multiple entries in a single array. For example, you can use an Edit Block to list and edit an Account's list of Contacts. Edit Blocks are repeatable blocks by default. You can prefill repeatable blocks with data by using an array format.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note You can't nest Edit Blocks within other Edit Blocks, and you can add only one level of Block inside an Edit Block. Also, Edit Blocks don’t support the Custom LWC Element.

1. In the Omniscript Designer, from the Build tab, expand **Groups**.
2. Drag an Edit Block into a Step.
3. Click the Edit Block's **Enable Edit Mode** icon.
4. From the Build tab, expand **Inputs** or another element category.
5. Drag the elements you need into the Edit Block. For example, for a Phone field, drag a Telephone element into the Edit Block.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note An Edit Block with an Edit Block Mode of Table can have up to six elements, or columns. Including more than six elements makes the columns small and uneven, resulting in odd word wrapping.
6. Where applicable, name the elements to match the field names. For example, for a Phone field, change the Telephone element's **Name** property from the Telephone1 default to Phone.