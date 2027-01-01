---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96f4eb5bbbc6c75b1394dc2981732e3c0c40ca5145ed648f301446e67e11a52d
title: Control Navigation Items in Lightning Console Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lwc_console_navigation_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_console_navigation_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01fa7d30f73b2d7bfb5c443ecf074120671820e80696925a77a0733b3ecef66e
description: The lightning/platformNavigationItemApi module provides methods to manage navigation items in the item menu of a Lightning console app.
products:
  - Cross Cloud
release: "264"
---
# Control Navigation Items in Lightning Console Apps

The `lightning/platformNavigationItemApi` module provides methods to manage navigation items in the item menu of a Lightning console app.

**Where:** This change applies to Lightning console apps in Enterprise, Performance, Unlimited, and Developer editions.

**Why:** The Navigation Item API methods provide a modern alternative to the `lightning:navigationItemAPI` Aura component.

**How:** Import the `lightning/platformNavigationItemApi` module to access the methods.

These API methods for LWC are available for Lightning console apps. All methods return promises.

- `focusNavigationItem()` — Focuses on the selected navigation object and opens the object's home page, which is usually the object's list view.
- `getNavigationItems()` — Returns information about all navigation items available in the item menu.
- `getSelectedNavigationItem()` — Returns information about the currently selected navigation item.
- `setSelectedNavigationItem(developerName)` — Selects a navigation item by its developer name (API name), such as `'standard-Account'`.
- `refreshNavigationItem()` — Refreshes the home page or split view of the currently selected navigation object.

#### See Also

- [_Salesforce Console Developer Guide_: **Methods for Navigation Items in Lightning Experience**](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_methods_lightning_navigationItemAPI.htm)