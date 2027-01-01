---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c4ca5bb633ba8c8299f03f5d36eea0efe0246188189c55c170d69d867bbf925
title: Configure Change History Preferences for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_change_history_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_change_history_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31df17ada4c2ddc2e2681a0eb835caebc540a9c56b485e131f4b115553a29b6d
description: You control change history settings across the organization. Because there are potentially many events, filter events using various criteria, such as by user, object type, or date.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Change History Preferences for B2C Commerce

You control change history settings across the organization. Because there are potentially many events, filter events using various criteria, such as by user, object type, or date.

For example, disable the change history feature entirely, or limit the number of days you want to keep change events.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Global Preferences** | **Change History**.
2. Select an **Instance Type**.
    
    This feature is available on Staging and Production instances.
    
    You can directly enable change tracking on a Production instance, but your settings are overwritten the next time you replicate global preferences to Production. To indirectly enable change tracking on a Production instance, configure your settings on a Staging instance and then replicate your settings to Production. On the Staging instance, select **Production** as your instance type to make sure that replication copies the settings to the Production instance.
3. Select **Enable Change History.**
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note The total count of change history events can differ from the sum of usage counts due to events belonging to more than one module.
4. Enter a value for the Cleanup Recorded History field between and 1 and 7 days.
    
    The Cleanup Recorded History field represents the number of days history changes are retained for viewing before B2C Commerce discards them.
5. Select the Business Manager modules you want to audit.
    
    On Staging instances, tracking is available for the following modules:
    
    - Object Definition
    - Site & Preference
    - Catalog
    - Price Book
    - Inventory List
    - Content
    - Online Marketing
    - Search & Sorting
    - SEO
    - Ordering
    - Assignments
    
    On Production instances, it's only available for the following modules:
    
    - Object Definition
    - Site & Preference
    - Inventory List
    - Online Marketing
    - Search & Sorting
    - SEO
    - Ordering
    - Assignments
6. Click **Apply**.