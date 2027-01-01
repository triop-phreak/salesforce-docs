---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c41df6abc1badc0075fbf93c21ff61a046956513f8dfe8de3e4478fb6c9c592
title: Point of Sale App Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_point_of_sale_app_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_point_of_sale_app_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e59322c62861c8dbd367af5488c5c102dc4a13c8acf19b717fd6fe4968d23087
description: The Point of Sale app requires data to operate offline, including product feeds, store logins, and tax rates. After the app is back online, it syncs offline tills and orders placed offline.
products:
  - Commerce
release: "264"
---
# Point of Sale App Flow

The Point of Sale app requires data to operate offline, including product feeds, store logins, and tax rates. After the app is back online, it syncs offline tills and orders placed offline.

The Point of Sale app needs to download data to work offline. This data includes product feeds, store logins, and tax rates.

The POS app must run in online mode at least once and download this data needed for offline functionality:

- Product Feed
    - As part of the 8.1.0.1 app build, the offline product feed now supports store-level product price/inventory changes.
    - We recommend that merchants generate delta feeds for product updates if the full product list is more than 50k records.
- Store Credentials
- Tax Rates
- Product Deltas

If offline mode is turned on (CMS configuration), use the Offline Logs deep link to check if the offline feed data was downloaded. This is usually set in **Hamburger Menu > More > Offline Logs** or **Hamburger Menu > Offline Logs**. This deep link is useful for determining whether a register is ready to function offline. It tells you how many records are in the register's offline database for each feed type. It also tells you if the register last checked for, downloaded, and finished storing new offline feeds.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Because some feeds (especially for Products) can be quite large, downloading and then storing (updating the register’s offline database) can take some time.

Depending on the type of data, checks for new offline feeds occur at regular intervals, on certain triggers, or both. For Products, Taxes, Associates, and Promotions, a check for new feeds happens at the refresh interval configured in CMS (“**Offline Database Refresh Time**”). The POS app consolidates all daily delta files into a single offline feed file. For example, if delta feeds are sent to Salesforce hourly, they are combined into one consolidated offline feed generated daily at the time specified by “**Offline Database Refresh Time**”. New associate credentials are retrieved on login as well. Lastly, **Download All** on this page forces a refresh of all offline feed data.

Some less common scenarios can also trigger a refresh of the register’s offline database on the next login. These are a change to the register’s language or associated Store ID.![Point of Sale App Data Downloads](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_NewFeedsScreen.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note “Last Processed Filename” and “File Created” fields are available only on version 10.4.1 and later.

## Online Syncing

After the app is back online, it syncs all the offline tills, followed by the orders placed offline.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important The POS app is designed to block the creation of a new till until offline till activity, orders, and login activity are finished syncing to Salesforce's backend.