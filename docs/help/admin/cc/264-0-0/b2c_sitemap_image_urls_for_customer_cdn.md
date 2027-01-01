---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a592a55240f0d727db35a00728f7efb5110054eb8ef9b90c866e9b350dc5b18
title: Sitemap Image URLs for Customer CDN
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_sitemap_image_urls_for_customer_cdn.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_sitemap_image_urls_for_customer_cdn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaab24c70c6a752acafc2209ca67514caed6e0ca2235dbc347387825a93400ed
description: Generate image URLs for your B2C Commerce sitemaps that use the customer content delivery network (CDN).
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Sitemap Image URLs for Customer CDN

Generate image URLs for your B2C Commerce sitemaps that use the customer content delivery network (CDN).

These image URLs consider the setting of `Http Static CDN Root` as configured in the [Customer CDN Settings](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_an_external_cdn.htm&release=264.0.0&type=5 "Use your own content delivery network (CDN) with Salesforce B2C Commerce's embedded CDN to deliver static and dynamic content to your customers. Deploy your CDN (or a reverse proxy) in front of B2C Commerce to improve performance and security, or to provide extra functionality.") as follows:

- If the `HTTP Static CDN Root` references an _absolute CDN root (with the host part)_, then it’s always used for image URLs, and the host name setting of the site map generation job is ignored.
- If the HTTP Static CDN Root references a _relative CDN root (without the host part)_, then the host name as specified for the job is used.If this host name isn't set, then the host name alias or `your.instance.hostname.example.com` is used.