---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b80ed1ab017b6a805870f7162b02bde2c52b0509af34a2d502fb58d018374c1c
title: Content Blocks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_cb_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_cb_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b82152ff507ccd838dcc2b7dd7aa38677cfd8e8e328658b9988fae838da2a03
description: Content blocks are compositions of one or more components that you define one time and reuse across multiple pages and B2C Commerce storefront regions. For example, a content block can assemble images, text, buttons, and other components into a single unit. Content blocks are part of Page Designer. They use a JSON-based format and are supported for PWA Kit, Storefront Next, Salesforce Reference Architecture (SFRA), and SiteGenesis storefronts. A storefront that doesn't use Page Designer can't use content blocks.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Content Blocks

Content blocks are compositions of one or more components that you define one time and reuse across multiple pages and B2C Commerce storefront regions. For example, a content block can assemble images, text, buttons, and other components into a single unit. Content blocks are part of Page Designer. They use a JSON-based format and are supported for PWA Kit, Storefront Next, Salesforce Reference Architecture (SFRA), and SiteGenesis storefronts. A storefront that doesn't use Page Designer can't use content blocks.

## Benefits

Use a content block when the same storefront content belongs on more than one page.

- Single source of truth: Define content one time and show it on multiple pages.
- Instant updates: Edit one time and update everywhere.
- Reduced maintenance: Eliminate repetitive page-by-page updates.
- Consistent branding: Keep promotional messages and design elements consistent across your storefront.
- Targeting and scheduling: Control when and to whom content is visible using scheduling rules, customer group filters, or campaign targeting.
- Visually manage content that appears across the storefront, such as in a header, a footer, a modal, or an overlay.
- Content quota optimization: Conserve content quota by reusing content blocks instead of placing multiple copies of components on separate pages.

## Tags

Use tags to organize content blocks so you can find a set of them later. On the Content Blocks list, the **Tags** column shows the tags, and the **Tags** quick filter returns content blocks that have every tag you select. See [Filter and Search Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_filter_search.htm&release=264.0.0&type=5 "Use the Content Blocks module to browse, search, and filter B2C Commerce content blocks. Filters include tags, campaign, promotion, schedule, targeting locale, customer group, and creation date."). When you edit one content block, use the **Tags** field in the component settings to search for a tag, add a tag, or remove a tag. To add or remove the same tags on several content blocks, use **Manage Tags**. See [Assign Tags to Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_assign_tags.htm&release=264.0.0&type=5 "Tag several B2C Commerce content blocks at once so you can find that set later in the Content Blocks list."). **Enable Content Tagging** is on by default.

A library export includes the tag assignments. A library import creates a missing tag by name and keeps the assignments.

## Where Content Blocks Can Be Used

Add content blocks to these storefront locations:

- Page regions: Regions within [Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_pd_pages.htm&release=264.0.0&type=5 "Page Designer is a B2C Commerce feature that lets merchants use a visual editor in Business Manager to design, schedule, and publish custom storefront pages by dragging page and component types. Developers create the reusable page types and component types with standard development processes and tools.") pages, such as hero banners, product list page content areas, and product detail page editorial sections.
- Sitewide regions: Regions that show the same content across the storefront, such as in a header.

Developers define regions in the storefront code. Merchandisers then add content blocks to page regions using Page Designer.

## Difference Between Content Blocks and Content Slots

Content blocks provide a visual, component-based alternative to [content slots](https://help.salesforce.com/s/articleView?id=cc.b2c_content_slots.htm&release=264.0.0&type=5 "You can embed a content slot in any part of your storefront site, to show products, categories, content assets, or static HTML based on a schedule. A content asset can be a flash graphic, product carousel, product search result set, or marketing graphic. Use Business Manager to create and schedule a slot configuration, instead of changing storefront code."). While both let merchandisers place dynamic content in specific storefront areas, content blocks offer a component-based visual editor, JSON-based delivery, and centralized lifecycle management.

## Limitations

To remove a content block from multiple pages, you must remove each instance individually from each page, or permanently delete the content block from the Content Blocks module.

## Work with Content Blocks

Manage content blocks from the Content Blocks module, use the Content Block Editor, or work with content blocks in Page Designer. To copy selected content blocks to another site, see [Import and Export Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_import_export.htm&release=264.0.0&type=5 "Use a library XML file to move selected B2C Commerce content blocks between sites, without exporting the whole content library.").

- **[Manage Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_manage.htm&release=264.0.0&type=5)**  
    Use the Content Blocks module in Business Manager to search, filter, target, and manage the lifecycle of B2C Commerce content blocks from a centralized location.
- **[Import and Export Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_import_export.htm&release=264.0.0&type=5)**  
    Use a library XML file to move selected B2C Commerce content blocks between sites, without exporting the whole content library.
- **[Content Block Editor](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_editor.htm&release=264.0.0&type=5)**  
    Create and edit a B2C Commerce content block on a focused canvas, without opening a page in Page Designer.
- **[Content Blocks in Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_page_designer.htm&release=264.0.0&type=5)**  
    In B2C Commerce Page Designer, save components as content blocks, add content blocks to pages, and remove content blocks from pages. Content blocks that you create or modify in Page Designer also appear in the Content Blocks module.