---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f87c261608e2976e6f9e0a5ea0f53dff562de79bc66cddf486420c8f45e246e
title: Frequently Asked Questions (FAQs)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_offline_feed_file_frequently_asked_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_offline_feed_file_frequently_asked_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34187903278b942fe8883c0bfd8953dcc66c89397544ed9c8ecded452fd52d90
description: Get answers to common questions about offline extract and files in Point of Sale CMS
products:
  - Commerce
release: "264"
---
# Frequently Asked Questions (FAQs)

Get answers to common questions about offline extract and files in Point of Sale CMS

## How do you manually trigger offline extract after loading a Store Inventory/Pricing feed?

If there is an urgent need to generate store-level extract after loading a Store Inventory/Pricing feed, you can do either of the following:

- Change the time of the offline extract in CMS.
- Load a Delta or Full Product file with the products in the Store Inventory/Pricing feed.

## When does the app retrieve offline Full and Delta files?

When the store associate logins onto the device, the POS app will download the Full file and then list of Deltas after.

Each store will get its variant of offline file based on the storeId that is passed from the app to the Point of Sale backend (this comes as one of the headers in API request).

The app will re-download the files once the refresh time has expired.

## What if the store associate has logged out? Does the counter continue to run?

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Yes, note that the counter is reset after the store associate logs in again.

## If a store associate has logged out, is the API call made with the storeId attribution?

The app stores the current storeId and registerId locally until the values are refreshed again.