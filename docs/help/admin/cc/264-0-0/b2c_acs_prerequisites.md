---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c34cdcfeccea99e569b3a0533fbc62e2623b29771a6984b60aca9396c9185d7
title: Prerequisites for Agentic Commerce Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_acs_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_acs_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99f3bb44724f09862bdc095119684c3c1917d175ee5f694d7732b2f02a47f8a4
description: Confirm that your catalog data, event instrumentation, pricing, and inventory meet requirements for Agentic Commerce Search for B2C Commerce. Incomplete or missing data reduces search relevance and keeps pricing sort options from working correctly.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Prerequisites for Agentic Commerce Search

Confirm that your catalog data, event instrumentation, pricing, and inventory meet requirements for Agentic Commerce Search for B2C Commerce. Incomplete or missing data reduces search relevance and keeps pricing sort options from working correctly.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Prerequisite Checklist

Confirm each prerequisite on your production instance. Keep the same catalog, shopper activity, price, and inventory data current on your development, staging, and production instances.

- **Search and browse API calls point to SCAPI on storefronts that use a third-party search provider**. Your implementation team makes that change. See the [Shopper Search API reference](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-search?meta=Summary) and [Storefront Compatibility](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_prerequisites.htm&release=264.0.0&type=5).
- **The product catalog is complete and accurate**. Missing or inaccurate catalog data degrades search relevance. See [Catalog Data Requirements](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_prerequisites.htm&release=264.0.0&type=5).
- **Session and event instrumentation is in place**. Confirm that required event types work on your storefront. See [Event Types Required](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_prerequisites.htm&release=264.0.0&type=5).
- **Pricing data is accessible**. Configure price books for the site in B2C Commerce. Confirm that pricing data is flowing from your catalog before model training. Products without pricing data appear in search results but don't sort correctly when a shopper selects a price-based sort option.
- **Inventory data is accessible**. If you manage inventory in B2C Commerce, confirm that your inventory data is current and the sync is active. See [Inventory Data](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_prerequisites.htm&release=264.0.0&type=5).
- **Shopper activity data is accessible**. Approve shopper activity data for AI model training. Shopper activity can come from Commerce Intelligence Platform, Google Analytics 4 (GA4), Adobe Analytics, or another analytics provider. If Commerce Einstein is off and you don't provide activity data from another analytics provider, the model trains on catalog and synthetic data only. See [Record Shopper Activity Data](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_prerequisites.htm&release=264.0.0&type=5).
- **Business Manager access is available**. Confirm that your Business Manager role has write access to the Agentic Commerce Search module. Also confirm that you have Business Manager Administrator access. If the person who implements your storefront runs the data checks or storefront tests, give that person Business Manager Administrator access. Confirm that you can go to **Merchant Tools** | **Search** | **Search Preferences**, and that you can open the **Rules Dashboard**. See [Create a Role in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_roles.htm&release=264.0.0&type=5 "A role is a named group of permissions. For example, group all the permissions related to catalog management into a role called Catalog Manager. Then assign this role to the user who manages the catalog.").
- **Indexing and sync schedules are in place**. On each instance, set the indexing, inventory sync, and replication schedules. Staging and production use incremental indexing for product updates.
- **Shop the Store**. If you offer Shop the Store (buy online, pick up in store), ask Salesforce to set it up with Agentic Commerce Search before model training. Agentic Commerce Search supports only read-only per-store price books.

After you confirm all items, [set up Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_enable.htm&release=264.0.0&type=5 "Configure search settings, rules, and sorting options for Agentic Commerce Search for B2C Commerce from Merchant Tools in Business Manager. Confirm searchable attributes, the search index, and a test query.").

## Catalog Data Requirements

Before Salesforce trains the Agentic Commerce Search model, confirm the site's catalog, variations, images, prices, locales, and search attributes. Incomplete data reduces search relevance.

- Assign each product on the site to a catalog, set its online dates, and mark it searchable.
- Link each primary product to its variation groups and variants.
- Confirm that each product image URL opens before a shopper logs in.
- Assign price books, currencies, and inventory lists to the site.
- Give each product on the site a price.
- Provide the product name, description, and attribute values for each locale on the site.
- Enter a value for each attribute that you use in search, search refinements, or sorting.

## Event Types Required

Agentic Commerce Search requires these event types to refine ranking:

- Session creation (one per visit)
- Product detail page views
- Search query events
- Product clicks from search and browse results
- Add-to-cart events
- Transaction events for completed purchases

## Record Shopper Activity Data

To capture shopper activity data for model training, turn on Commerce Einstein in Business Manager. Go to **Administration** | **Operations** | **Active Merchandising Analytics Configuration**. If Commerce Einstein is off and you provide no other activity data, shopper activity data doesn't reach Agentic Commerce Search. Provide this data from Commerce Intelligence Platform, GA4, Adobe Analytics, or another analytics provider. The AI model trains on catalog and synthetic data only when you don't provide that activity data.

![The Active Merchandising Analytics Configuration page in Business Manager showing the Commerce Einstein enabled toggle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_acs_merch_analytics_config_admin.png)

## Storefront Compatibility

If your storefront uses SCAPI search APIs, including Storefront Next and Composable Commerce storefronts, Agentic Commerce Search works without further changes.

If your storefront uses custom code, such as a custom cartridge, hard-coded search refinements, or custom filters, that code can change your search results. Custom sorting and caching can also change search results. A partner or your implementation team tests the code with Agentic Commerce Search before launch.

If your storefront uses a third-party search provider, then point search and browse API calls to SCAPI before you turn on Agentic Commerce Search. Ask a partner or your implementation team to perform this action. See the [Shopper Search API reference](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-search?meta=Summary).

## Inventory Data

Inventory data syncs to Agentic Commerce Search on a scheduled basis. Set the inventory sync schedule on each instance. For inventory that you manage in B2C Commerce, confirm that inventory data is current and the sync is active before model training. If you manage inventory outside B2C Commerce, then contact your Salesforce account team to set up your independent inventory feed.