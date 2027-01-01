---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b0229641182d8738dc947383b488ab9e80395e0ae473cd26cc1ef8126434226
title: Granular Data Replication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_granular_data_replications.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_granular_data_replications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4200bdd66226a723562ba46d798be97487523f2c029bfb92f9a50cda0a1a4c3
description: Granular replication complements and enhances existing B2C Commerce data replications but doesn't replace them.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Granular Data Replication

Granular replication complements and enhances existing B2C Commerce data replications but doesn't replace them.

The granular replication feature addresses the need to make small updates to content in production as needed. Make granular data updates for these three replication groups:

- Products: Update specific products from staging to production.
- Price Books: Update specific price table entries from staging to production.
- Content Assets: Update specific content assets from staging to production.

Watch this video to see how to use granular replication.

If you can’t watch the video in full screen, open this link in a new tab: [Use Granular Replication](https://salesforce.vidyard.com/watch/SwPFKZcE94jzWyxUS6G79w).

- **[Set Up Granular Replication](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_granular_replication_for_your_site.htm&release=264.0.0&type=5)**  
    Turn on granular replication in your staging and production B2C Commerce instances, and give merchandisers permission to publish individual objects.
- **[Replicate Products with Granular Replication](https://help.salesforce.com/s/articleView?id=cc.b2c_replicate_products_with_granular_replication.htm&release=264.0.0&type=5)**  
    Replicate products and product images from staging to production on your B2C Commerce site.
- **[Replicate Prices with Granular Replication](https://help.salesforce.com/s/articleView?id=cc.b2c_replicate_price_books_with_granular_replication.htm&release=264.0.0&type=5)**  
    Replicate specific prices from staging to production on your B2C Commerce site.
- **[Replicate Content Assets with Granular Replication](https://help.salesforce.com/s/articleView?id=cc.b2c_replicate_content_assets_with_granular_replication.htm&release=264.0.0&type=5)**  
    Replicate specific content assets from staging to production on your B2C Commerce site.
- **[Publish Specific Page Designer Pages with Granular Replication](https://help.salesforce.com/s/articleView?id=cc.b2c_publish_specific_pages.htm&release=264.0.0&type=5)**  
    Run small, targeted replications of Page Designer pages multiple times a day, without the expense and complexity of a full data replication. Before you start, turn on granular replications and organize the pages that you want to replicate into a content library asset folder.
- **[Review Granular Replication Status](https://help.salesforce.com/s/articleView?id=cc.b2c_review_granular_replications.htm&release=264.0.0&type=5)**  
    Use the Granular Replication table to review past, ongoing, and upcoming granular replication jobs on your B2C Commerce site.