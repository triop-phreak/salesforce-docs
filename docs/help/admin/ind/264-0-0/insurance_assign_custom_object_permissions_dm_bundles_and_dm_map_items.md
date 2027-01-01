---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7055386fc29635fdb603878d5dce2671a9ae98b1a67e7c5a648bde4ee2afff1a
title: Assign Custom Object Permissions for Data Mapper Bundles and Data Mapper Map Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_assign_custom_object_permissions_dm_bundles_and_dm_map_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_assign_custom_object_permissions_dm_bundles_and_dm_map_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 333c2ed866545bf78b32f3abfb2ef9810e108063b8d2fa38fd33f8c1d0e68607
description: Assign custom object permissions for the Omnistudio Data Mapper Bundles and Data Mapper Map Items custom objects so that your users can run Data Mapper.
products:
  - Insurance
release: "264"
---
# Assign Custom Object Permissions for Data Mapper Bundles and Data Mapper Map Items

Assign custom object permissions for the Omnistudio Data Mapper Bundles and Data Mapper Map Items custom objects so that your users can run Data Mapper.

1. From Setup, enter Users in the Quick Find box, then click **User Management Settings**.
2. Set the **Enhanced Profile User Interface** option to **Disabled**.
3. From Setup, enter Users in the Quick Find box, then click **Profiles**.
4. Find the profile for the users and click **Edit**.
5. Scroll to the Custom Object Permissions section.
6. Select the appropriate permissions for the **Vlocity Data Mapper Bundles** and **Vlocity Data Mapper Map Items** custom objects.
    
    Designer users need all permissions. Other users need only the Read permission.
7. Click **Save**.
8. Repeat steps 3 through 7 for all profiles that need access to Data Mappers.