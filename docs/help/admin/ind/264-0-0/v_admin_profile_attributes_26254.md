---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27c3b1253281b39d6f00cc4033cc1f51a717787bae8c598b48bbe7e169533e14
title: Profile Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_profile_attributes_26254.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_profile_attributes_26254.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85916d9df7faba9b73b4aeb4a787034563cb0b5572495f00828f7b136a794bf9
description: "Attributes describe objects. Vlocity supports two types of attributes: profile attributes and product attributes. Profile attributes are like tags that provide more information about the entity in the profile. For example, you might have different customer tiers, or you want to note customer interests for future sales opportunities."
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Profile Attributes

Attributes describe objects. Vlocity supports two types of attributes: profile attributes and product attributes. Profile attributes are like tags that provide more information about the entity in the profile. For example, you might have different customer tiers, or you want to note customer interests for future sales opportunities.

To apply attributes to a record, select the attribute from the list displayed on the record.

**Profile Attribute Picklist**

![Values for the Customer Tier attribute are Platinum or Platinum Elite.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_profileattributes.jpg)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

For information about product attributes, see Product AttributesProduct Attributes in EPC.

- **[Attribute Categories](https://help.salesforce.com/s/articleView?id=ind.v_admin_attribute_categories_26269.htm&release=264.0.0&type=5)**  
    Before you create attributes, you must create attribute categories to group those attributes. For example, profile attribute categories may include _Family_, _Interests_, _Service Lines_, or _Noted Concern_.
- **[Add Attributes to Page Layouts](https://help.salesforce.com/s/articleView?id=ind.v_admin_add_attributes_to_page_layouts_26312.htm&release=264.0.0&type=5)**  
    Vlocity includes a Visualforce component that lets you add Attributes to the page layouts of some objects.
- **[Display Attributes on an Object Page](https://help.salesforce.com/s/articleView?id=ind.v_admin_display_attributes_on_an_object_page_26403.htm&release=264.0.0&type=5)**  
    You can add an Attributes component to the Visualforce page for any object that supports attributes. For example, you can display Attributes that capture information about Opportunities.
- **[Add Attributes to Content](https://help.salesforce.com/s/articleView?id=ind.v_admin_add_attributes_to_content_26469.htm&release=264.0.0&type=5)**  
    To identify the key themes or information included in the material, you can add Attributes to content. You can then match customers with content by identifying Attributes that are common to the two.
- **[Create New Profile Attribute Categories](https://help.salesforce.com/s/articleView?id=ind.v_admin_create_new_profile_attribute_categories_26499.htm&release=264.0.0&type=5)**  
    The type of attribute is defined at the Attribute Category level. Attributes Categories must created before you can add attributes to the category. Typically, Profile Attributes are used with Vlocity Intelligence and can be automatically assigned.
- **[Create New Profile Attributes](https://help.salesforce.com/s/articleView?id=ind.v_admin_create_new_profile_attributes_26588.htm&release=264.0.0&type=5)**  
    Attributes act like tags that provide more information about the entity in the profile. Typically, Profile Attributes are used with Vlocity Intelligence and can use attribute assignment rules.
- **[Private Profile Attributes](https://help.salesforce.com/s/articleView?id=ind.v_admin_private_profile_attributes_26670.htm&release=264.0.0&type=5)**  
    If a profile attribute category's **User Attributes Created Private** checkbox is checked, any user-created attributes in that category are set to private. The attributes are only visible to the user who created them.
- **[Merge Profile Attributes](https://help.salesforce.com/s/articleView?id=ind.v_admin_merge_profile_attributes_26678.htm&release=264.0.0&type=5)**  
    To eliminate duplicate and misspelled attributes, you can merge them to a selected attribute. After merging to a master attribute, all other merged attributes become inactive.
- **[Export Profile Attributes](https://help.salesforce.com/s/articleView?id=ind.v_admin_export_profile_attributes_26697.htm&release=264.0.0&type=5)**  
    You can export Account or Contact records by attribute. Records are exported to a .csv file.