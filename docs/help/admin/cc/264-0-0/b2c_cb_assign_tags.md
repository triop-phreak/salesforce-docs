---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51dfebf05e4826e30585a3f19b0546e4b5dbba37038f3dac76725ab3070a5b6c
title: Assign Tags to Content Blocks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_cb_assign_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_cb_assign_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5584294798bc4e019c10fea1f04360f10e5eaf1bf48ae644a70576bcda806752
description: Tag several B2C Commerce content blocks at once so you can find that set later in the Content Blocks list.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Assign Tags to Content Blocks

Tag several B2C Commerce content blocks at once so you can find that set later in the Content Blocks list.

Turn on **Enable Content Tagging** if it's off. The switch is on by default.

Add the same tag to every content block in a set, such as the holiday banners, so you can filter the Content Blocks list to that set later. Remove a tag from the selection when those content blocks no longer belong in the set.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Content Blocks**.
2. Select the content blocks that belong in the set.
3. On the toolbar, click **Manage Tags**.
4. Add or remove tags for the selection.
    
    1. In **Add tags**, search for a tag or enter a new name.
    2. Under **Assigned to all**, review the tags on every content block you selected.
    3. Under **Assigned to some**, review the tags on only some of the selected content blocks.
    4. Enter a name that isn't in the library, and then click **Add** followed by that name.
        
        A content block can have up to eight tags. A tag name can be up to 15 characters and can include letters, numbers, hyphens, and underscores. The library treats uppercase and lowercase as the same name. The same limits apply in the **Tags** field when you edit one content block. Duplicating a content block copies its tag assignments.
    
    On the Content Blocks list, the **Tags** quick filter returns the content blocks that have every tag you select. The filter treats uppercase and lowercase as the same. [Filter and Search Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_filter_search.htm&release=264.0.0&type=5 "Use the Content Blocks module to browse, search, and filter B2C Commerce content blocks. Filters include tags, campaign, promotion, schedule, targeting locale, customer group, and creation date.") includes that filter with the other list filters.

#### See Also

- [Set Feature Switches in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_feature_switches.htm&release=264.0.0&type=5 "Salesforce B2C Commerce keeps certain new features turned off by default, to prevent disruption to your existing sites. Use feature switches, sometimes called feature toggles, to turn on new features only when your site is ready.")