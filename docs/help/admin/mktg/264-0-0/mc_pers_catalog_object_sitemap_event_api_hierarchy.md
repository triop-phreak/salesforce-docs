---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a42c70dbb39eaf9bb34a0adf801666fefbd96128ea0002ad393e5e8ae38d7a7
title: Build Category Hierarchy Using the Sitemap/Event API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_catalog_object_sitemap_event_api_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_object_sitemap_event_api_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f89080f2f507a1e964184d71d8dca5827f8f3970f3c7f7fa79f31b4f9839185
description: Using the Sitemap/Event API to build category hierarchy with a many-per-item category cardinality results in a pipe-delimited category structure that is separate from the idPath framework used by the category ETL.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Build Category Hierarchy Using the Sitemap/Event API

Using the Sitemap/Event API to build category hierarchy with a many-per-item category cardinality results in a pipe-delimited category structure that is separate from the idPath framework used by the category ETL.

Using this approach, the ID path attribute doesn’t appear below the ID attribute on an item detail page. Instead, a path view appears below the name of the item at the top of the page.

![Screen capture highlighting the ID path appearing below the name of the catalog item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_hierarchy_w_sitemap_event_api.png)

Another benefit of using the Sitemap/Event API is that it creates a faceted tree view in the UI that is easy to understand.

![Screen capture showing a faceted tree view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_hierachy_faceted_tree.png)

A pipe-delimited category tag is treated as a single category tag for an item. However, the categories appear separately in the faceted tree view. For example, a category of **Mens** | **Footware** | **Shoes** | **Running** is a single category tag on an item, but it displays in the category UI tree as four levels.

![Screen capture showing how a single category tag on an item appears as multiple levels in a category UI tree.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_single_cat_four_levels_tree.png)

## Applying Categories to Products, Blogs, or Articles Using the Sitemap/Event API

When using the Sitemap/Event API to apply categories to a product, blog, or article, keep these considerations in mind.

- The Sitemap/Event API leverages user events for category creation and hierarchy construction. For this reason, you can’t bulk load your category hierarchy structure. If you want to bulk load categories, use the category ETL approach instead.
- To enable the sitemap to set category values on an item, disable strict catalog security. When strict security is enabled, categories populate on the category page but aren’t applied to items. For more information, see [Strict Catalog Security](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_strict_security.htm&language=en_US).
- A pipe-delimited category tag in an event, from either the sitemap or API, is treated and stored as a single tag for the item. For example, a view against an item that has the category Mens|Footwear|Shoes|Running tracks a view against each tier of the tree in the UI.
- Sending a hierarchy in an event where the order of the category item doesn’t match what’s stored results in a new tag being added to the item. The event also tracks statistics against each tier of the new tag. For example, a view event occurs on an item with Mens|Footwear|Shoes|Running as a tag. However, the item includes categories for only Mens|Footwear|Shoes, but not Running. Because the categories don’t match, the event creates a tag on the item and then tracks a view against the Mens, Footwear, and Shoe categories. ![Screen capture showing multiple tags on an item that were created because the categories didn't match.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_items_w_different_hierarchies.png)
- The product ETL can’t append a pipe-delimited hierarchical category to an item. For this reason, we recommend not updating categories using the product ETL when relying on the pipe-delimited structure that’s set using the Sitemap/Event API. The ETL replaces what is on the item with what is provided in the ETL. For example, Mens|Footwear|Shoes|Running replaces a hierarchical tag with four individual category tags.
- When using the Sitemap/Event API approach, ensure that all events sent for an item include the full pipe-delimited structure and that category capitalization is consistent.

## Using Sitemap/Event API Categories in Segments and Machine Learning

When using categories in segments and in Einstein recipes, keep these considerations in mind.

- If all sent events contain the full pipe-delimited hierarchy for an item, we recommend creating a segment for the top-level category (for example, Men’s). This segment would include anyone who viewed an item in the top category or lower.
    
    When using the Sitemap/Event API approach, an event can occur only against the top-level category for that category to be a standalone, selectable option.
- By default, when using categories in Einstein recipe exclusions or inclusions, selecting a higher-level category doesn’t affect items containing lower-level categories. For example, excluding a higher-level category doesn’t automatically exclude items that contain lower-level categories. To either exclude or include lower-level categories, check the **Also exclude child categories** or **Also include child categories** option for the category you’re configuring.