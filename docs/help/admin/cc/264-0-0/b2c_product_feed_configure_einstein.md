---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43bfe13c30b4299e81c29aed0438eb7558185dbd4c5075c8cd4b84be57882427
title: Configure Catalog and Order Feeds for Commerce Cloud Einstein Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_product_feed_configure_einstein.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_configure_einstein.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9c8260aaed55fda511b65908ed0baaa38a3cbda4034b05aee7d8dde2923479c
description: Before you can use the OpenAI or Google catalog feed integration, configure Einstein catalog feeds. If your B2C Commerce site already uses Einstein features, you can skip this task.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Catalog and Order Feeds for Commerce Cloud Einstein Deployment

Before you can use the OpenAI or Google catalog feed integration, configure Einstein catalog feeds. If your B2C Commerce site already uses Einstein features, you can skip this task.

You need Business Manager administrator permissions to configure Einstein feeds.

The OpenAI and Google catalog feed integrations rely on Commerce Cloud Einstein catalog feeds. If you haven't configured Einstein feeds before, set up the catalog and order feeds as described in [Configure a Commerce Cloud Einstein Deployment](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_einstein_deployment.htm&release=264.0.0&type=5 "Schedule catalog and order feeds on your production instance so B2C Commerce Einstein can train on your product and order data before you use its features."), and apply the product feed settings below as you go.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Configure catalog and order feeds only on production instances. Einstein doesn't support feeds from staging or development instances. If you enable feeds for staging or development, they show as successful in Business Manager but the site isn't deployed. Feeds from all instances land under the same site ID, so a staging or development feed can overwrite the production catalog and add test orders to the data Einstein learns from.

The product feed integration uses only the catalog feed. Order feeds aren't required for product feed syndication. Configure the order feed only if you use other Einstein features that need it, such as Commerce Insights or Product Recommendations.

In the **Host** field, enter the storefront hostname for the current site, such as `www.mycompany.com`. The product feed uses this hostname to construct the product URL column for each product—the url column for the OpenAI feed or the link column for the Google feed—so shoppers who click through from ChatGPT or Google land on your storefront. If the field already shows a value such as `mycompany-realm-pod.demandware.net`, that's the instance hostname, not your storefront hostname. Replace it with the storefront hostname before you save. Don't include the URL scheme (`https://`).

If you select **Out-of-Stock Products** when you define feed actions, the product feed uses that setting to include or exclude out-of-stock products in the feed. Include out-of-stock products only in the initial data feed to Einstein, and disable them later in the data feeds user interface. Einstein doesn't need out-of-stock products because it infers them from data feed changes.

For a walkthrough of the Einstein deployment steps, see the video [Configure Catalog and Order Feeds for Commerce Cloud Einstein Deployment](https://youtu.be/5YKKqpNuqds?si=kwSoyakQjLI9JX9n).