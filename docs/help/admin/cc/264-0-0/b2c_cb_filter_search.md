---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9b42ff4b382db0578004d1470444be37dd8bb70ce224395e96aa9c7b65733b3
title: Filter and Search Content Blocks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_cb_filter_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_cb_filter_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 204cb1b105f34a9132f0526c557ce48b6ebb9659b27ed2ba5b0434478da3a958
description: Use the Content Blocks module to browse, search, and filter B2C Commerce content blocks. Filters include tags, campaign, promotion, schedule, targeting locale, customer group, and creation date.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Filter and Search Content Blocks

Use the Content Blocks module to browse, search, and filter B2C Commerce content blocks. Filters include tags, campaign, promotion, schedule, targeting locale, customer group, and creation date.

Use the Content Blocks list to find one B2C Commerce content block by name or to narrow the list with the quick filters. The list includes a **Preview** column. When **Enable Content Tagging** is on, the list also includes a **Tags** column and a **Tags** quick filter. The search field is **Search by name**.

The **Schedule** column shows **Continuously** when the content block has no start date and no end date. A start date and an end date appear together, with the start date first. A start date with no end date shows the start date, and then an infinity sign. An end date with no start date shows an infinity sign, and then the end date. The **Tags** quick filter returns content blocks that have every selected tag. The filter treats uppercase and lowercase as the same. A content block can have up to eight tags, and a tag name can be up to 15 characters. [Assign Tags to Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_assign_tags.htm&release=264.0.0&type=5 "Tag several B2C Commerce content blocks at once so you can find that set later in the Content Blocks list.") is where you add or remove those tags.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Content Blocks**.
2. To search for a specific content block, enter a name in **Search by name**.
3. To filter the content blocks, use one or more of the available filters:
    - **Tags**—show content blocks that have every selected tag. The filter treats uppercase and lowercase as the same.
    - **Campaign**—filter by content blocks assigned to a specific campaign.
    - **Promotion**—filter by content blocks assigned to a specific promotion.
    - **Schedule**—filter by content blocks scheduled to appear within a date range.
    - **Targeting Locale**—filter by content blocks targeted to a specific locale.
    - **Customer Group**—filter by content blocks targeted to a specific customer group.
    - **Creation Date**—filter by the date you created the content block.
4. To sort the list, click a column header.