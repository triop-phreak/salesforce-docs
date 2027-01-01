---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ba1a3c603472b1564e849089bb1e288d9505f5f9c7e53114231103614d96e3a
title: Assign an Inventory List to a Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_assigning_an_inventory_list_to_a_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_assigning_an_inventory_list_to_a_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4116721d35d312ba1ce5727333c36f9c8937a0c83d1a5236a890f1998260cf9
description: Assign an inventory list to one or more B2C Commerce sites.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Assign an Inventory List to a Site

Assign an inventory list to one or more B2C Commerce sites.

A site can be assigned to only one inventory list.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Inventory**.
    
    If you see unavailable fields, you have read-only permission. You can search for inventory lists and view their details. You can't modify, delete, or create inventory lists. If you have mixed permission to access one module (via different roles), the higher-level access is granted. See your administrator if you require write access.
    
    For read-only access, the role still needs the functional permissions, either `Manage_Inventory` (for all inventory lists globally) or `Manage_Site_Inventory` for selected sites.
2. Click **Edit** for an inventory list.
3. Select the **Site Assignments** tab.
4. Select the site to which you want to assign the inventory list.
    
    If the site has another list already assigned, that list is unassigned.
5. Click **Apply**.
    
    Assign an inventory list to more than one site at a time. The initial site import can import the assignments of inventory lists to certain sites. Each site can reference the ID of an inventory list. If so, to activate the assignment, create (or import) an inventory list with the same ID referenced by the individual assignment of the imported sites. If an inventory list is removed, the site assignment remains and activates again once you create an inventory list with the same ID.