---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4152f9c45a592c9b51c7590403871d93789ebea813690944125b6dd248cca4c
title: Permission Sets for Retail Execution Users (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_permsets_retail_execution_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_permsets_retail_execution_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75d07224dbf545a65560f45648e498400be52e1f420e1ffa522bf85f018bfb5c
description: Consumer Goods Cloud primarily uses managed permission sets as the standard for all users. These permission sets are mandatory and essential for automatic push upgrades, ensuring seamless access after updates. All customers, including those on pre-Summer ’24 versions, must use or migrate to these managed sets. The unmanaged permission sets are listed for historical reference only.
products:
  - Consumer Goods
release: "264"
---
# Permission Sets for Retail Execution Users (Enhanced Model)

Consumer Goods Cloud primarily uses managed permission sets as the standard for all users. These permission sets are mandatory and essential for automatic push upgrades, ensuring seamless access after updates. All customers, including those on pre-Summer ’24 versions, must use or migrate to these managed sets. The unmanaged permission sets are listed for historical reference only.

You can assign predefined permission sets to different Retail Execution users:

- Administrators: To set up master data objects and maintain retail execution (Field Sales Execution and Field Sales management apps).
- Users: To perform their roles and responsibilities within the org based on user type access. For example, sales reps or supervisors.
- Worker processes: To grant batch users access to run a Consumer Goods Cloud Processing Services worker process.
- Analytics User: To access and analyze Consumer Goods Cloud data.

Review the available permission sets and assign the ones that match each user's role.

- **[Retail Execution Permission Set Considerations (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_permsets_retail_execution_considerations.htm&release=264.0.0&type=5)**  
    Review these important considerations for setting up permission sets.
- **[Permission Sets From Summer ’24 (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_permsets_re_from_summer24.htm&release=264.0.0&type=5)**  
    Review the recommended managed package permission sets for different user roles within the Consumer Goods Cloud.
- **[Permission Sets Before Summer ’24 (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_permsets_re_before_summer24.htm&release=264.0.0&type=5)**  
    Before Consumer Goods Summer ’24, permission sets were delivered as static resources (unmanaged permission sets) that customers had to add manually. To avail automatic managed package push upgrades, upgrade to Winter ’26 or higher. Migrate to managed permission sets and reapply your customizations to the new permission sets.
- **[Assign Permission Sets to Consumer Goods Managed Package Users](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_offline_app_permsets.htm&release=264.0.0&type=5)**  
    Give users access to specific features and functions without altering the existing profiles of the users.
- **[Review Custom Permission User Role Mappings for the Consumer Goods Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_offline_app_custom_user_role_mapping.htm&release=264.0.0&type=5)**  
    With custom permission user role mapping, users can access the required features or processes they need for their role on the Consumer Goods Cloud mobile app. When you install the Consumer Goods Cloud managed package, the user role mapping is done automatically for custom permissions if you run the PostInstallDemoSetupDataBatch Apex class. If you're a customer who's upgrading the managed package, the user role mapping is done when you manually upload the demo data through Static Resource files for the release.