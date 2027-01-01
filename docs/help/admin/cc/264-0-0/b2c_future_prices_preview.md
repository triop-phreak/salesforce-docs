---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42eeda1a14cd2252f5a7b4030d1192cdddefaa111ee662bec72cc4b6433bc989
title: Future Prices Preview in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_future_prices_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_future_prices_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9f47238c3b5df4ee95acea50e9c5b60f5a18659d4d55d65818a2d67f010a8f1
description: Use the Toolkit Preview to confirm future dated prices for products on your site.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Future Prices Preview in B2C Commerce

Use the Toolkit Preview to confirm future dated prices for products on your site.

Preview future dated prices for SiteGenesis and Salesforce Reference Architecture (SFRA) implementations of your B2C Commerce site. The Preview feature is available with future prices set in Business Manager price tables.

For example, your site has two price tables, one, that is continuous and one for a summer sale. The continuous price table is active except for the summer sale period when the summer sale price table is active. Preview and confirm future pricing for products during the summer sale period using site preview.

**SiteGenesis Pricing Preview**

For a site genesis implementation, preview pricing in the product detail and product listing pages. The `PriceBookMgrImpl.getActivePriceScaleTable()` method retrieves price information for product listing and product detail pages and uses the time set from this method (future date).

**SFRA Pricing Preview**

For an SFRA implementation, you can only view future-dated pricing from the product detail page. The product listing doesn’t show future dated pricing.

To maximize search performance, SFRA uses a different method for the search and product listing pages. This method caches the quantity one prices for the given set of applicable price books. The cache is pre-populated at the top of each hour and the quantity one price is computed for the next one hour only, not for future dated prices.

**Future Dated Pricing for Shoppers**

You can also customize your SFRA site to let your shoppers view and take advantage of a future dated price with the `CustomerMgr.setEffectiveTime` method. For example, when a shopper schedules a store pickup for next week, they can take advantage of reduced pricing set for that week.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Future dated pricing for shoppers is only available as a customization with the CustomerMgr.setEffectiveTime method. An SFRA implementation configured with future dated pricing for shoppers only shows the future price in the product details page.