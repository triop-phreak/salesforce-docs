---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cb3ecbb2d02400aca89fb706cce032ba099ce2278a8f54f3ecb897b988d68ab
title: Notify Search Engines About Your B2C Commerce Sitemap
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_notifying_search_engines_about_your_sitemap.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_notifying_search_engines_about_your_sitemap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c322f56d40890531bd6eed60a1382cec931e214692f8c00666ac6d9228636c6d
description: After successfully creating a sitemap for a storefront, submit the sitemap to main search engines manually. Register with the Google Sitemaps program and submit your sitemap. Use this program also to see some interesting statistics about your site, such as the most used keywords and any spidering problems.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Notify Search Engines About Your B2C Commerce Sitemap

After successfully creating a sitemap for a storefront, submit the sitemap to main search engines manually. Register with the Google Sitemaps program and submit your sitemap. Use this program also to see some interesting statistics about your site, such as the most used keywords and any spidering problems.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Although this topic deals specifically with Google, all search engines have a similar procedure. To extend SEO, in addition to submitting your sitemap to Google, you can also submit it to Yahoo and other search engines.

1. If you don't already have a search engine account, create one. For Google, search on "Webmaster Tools". Create your account on the Webmaster Tools page.
2. Log in to your search engine account.
3. On the Dashboard page, enter the URL for your site.
4. On the Overview page, click the **Verify Your Site** link.
5. Register your site with the search engine.
6. Place the location of your `sitemap_index.xml` file in your `robots.txt` file.

Google checks your sitemap for updates regularly, so submit your sitemap only once.

Although you produce new sitemaps on a regular schedule, Google only updates its links after requesting the sitemap. If you produce sitemaps more frequently than Google checks for updates, ping their sitemap server to notify Google about the updates.