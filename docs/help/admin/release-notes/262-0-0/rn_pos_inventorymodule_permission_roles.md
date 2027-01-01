---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9cd05957032ed4ad528c8a05ef008619c7923104b470c1471fa2cd31cae9d1c
title: Reduce Compliance Risk with Granular Inventory Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_inventorymodule_permission_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_inventorymodule_permission_roles.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a1f69cef681d38448af51fff882709847bd88fe5888e02c9c9470469ab2af9c
description: Restrict access to specific inventory modules by configuring permissions for transfers, adjustments, and cycle counts. This change replaces the single inventory permission with separate permission settings for each inventory module, giving you the flexibility to define access for different roles. By limiting access to specific modules, you prevent operational risks and maintain tighter control over your store data.
products:
  - Cross Cloud
release: "262"
---
# Reduce Compliance Risk with Granular Inventory Permissions

Restrict access to specific inventory modules by configuring permissions for transfers, adjustments, and cycle counts. This change replaces the single inventory permission with separate permission settings for each inventory module, giving you the flexibility to define access for different roles. By limiting access to specific modules, you prevent operational risks and maintain tighter control over your store data.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Advanced | CMS User Management | Roles**. Create a role or edit an existing role. To manage permissions for individual inventory modules, set Inventory to none (1). Then select the permission level for adjustments, transfers, and cycle counts (2).

![Role Permission Screen in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_comm_pos_inventorymodule_permissions.png)

#### See Also

- [_Salesforce Help:_ Point of Sale CMS Roles (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_configure_cms_roles.htm&language=en_US)