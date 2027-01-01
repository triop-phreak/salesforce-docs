---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dda07b7f7432cf1c9213ceac8b00248f575189a87a1206ec260e5a9c0b943030
title: Using Catalog Feed Integration with Google to Reach Shoppers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_google_product_feed.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_google_product_feed.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1108b59d3715ad18173f95f60c05060715301d1d6284f469f6148718ced131fe
description: Syndicate your catalog to Google by sending a curated product feed to Google Merchant Center. Map B2C Commerce product fields to the channel fields that Google expects, filter which products are included, and preview the feed before turning on the daily sync. Maintain accurate product titles, prices, images, and availability on Google without writing custom code.
products:
  - Cross Cloud
release: "262"
---
# Using Catalog Feed Integration with Google to Reach Shoppers

Syndicate your catalog to Google by sending a curated product feed to Google Merchant Center. Map B2C Commerce product fields to the channel fields that Google expects, filter which products are included, and preview the feed before turning on the daily sync. Maintain accurate product titles, prices, images, and availability on Google without writing custom code.

**Where:** This change applies to B2C Commerce and is available in the United States only. To use Catalog Feed Integration with Google, you need a Google Merchant Center account, where you retrieve the SFTP credentials that B2C Commerce uses to deliver the feed.

**When:** Catalog Feed Integration with Google is generally available with the B2C Commerce 26.8 release.

**How:** In Business Manager, click App Launcher, and then select **Merchant Tools** | **Site** | **AI & Social Integrations** | **Google**. On the General Settings tab, enter your SFTP credentials from Google Merchant Center. On the Catalog tab, configure field mappings and product filter rules, preview the feed, and then turn on the daily sync.

#### See Also

- [_Salesforce Help_: Catalog Feed Integration with Google (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=cc.b2c_google_feed_overview.htm&language=en_US)