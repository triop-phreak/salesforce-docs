---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec3a0308fd273434155c45e35ec0690e5d889cdf0067e7d11f9c27833e416a94
title: Create a User Profile for Consumer Goods Objects (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_create_user_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_create_user_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b611c8ddac9497a9a4b3a7dc8716f9560efd35af30b5bb5ccf4d11525bb3a3f
description: Give your users access to the required objects by assigning a user profile. To manage access, you can set and change the standard object permissions.
products:
  - Consumer Goods
release: "264"
---
# Create a User Profile for Consumer Goods Objects (Base Model)

Give your users access to the required objects by assigning a user profile. To manage access, you can set and change the standard object permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

1. From Setup, enter Profiles in the Quick Find box.
2. Under **Users**, select **Profiles**.
3. Clone the Standard User profile, and assign it a name.
    
    You can now assign the objects, page layouts, and permissions to the profile.
4. At the page header level, click **Edit** and navigate to the standard object permissions section.
5. Assign create, read, update, delete, and view all records permissions in the required combinations to the Consumer Goods objects.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note You can’t change the create, read, update, or delete permissions for the Associated Location object in a user profile.
    
    The permissions control access at the object level. The sharing model controls access to individual records within that object type. Set access levels based on the functional requirements for the profile. For example, create different groups of permissions for sales reps, sales managers, territory manager, and administrators.

#### See Also

- [User Permissions](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&type=5&language=en_US)
- [Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&type=5&language=en_US)
- [Object Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_object_perms.htm&type=5&language=en_US)
- [Objects and Records in Retail Execution](https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_objectsandrecords.htm&type=5&language=en_US)