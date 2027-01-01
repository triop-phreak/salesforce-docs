---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbcaf7943c4c16b4cad9ef31c1b1ecbe7906486539891756fc3d62643be09cca
title: Use the Web Adapter Cache Key Ignore Feature Switch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_9_w7888302_wa_cache_key_ignore_ft_mjb.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_9_w7888302_wa_cache_key_ignore_ft_mjb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b737fc733250d477858dc9bcc8dd0cfb56927d55710e099b553e103911a10b4d
description: Customers with administrator access can now edit the Web Adapter Cache Key Ignore feature switch (toggle) to manage the caching of query strings.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Use the Web Adapter Cache Key Ignore Feature Switch

Customers with administrator access can now edit the Web Adapter Cache Key Ignore feature switch (toggle) to manage the caching of query strings.

Why: The Web Adapter Cache Key Ignore by Query String feature switch instructs the Web Adapter to ignore the specified URL parameters when caching the pages.

How: Go to **Administration** | **Global Preferences** | **Feature Switches** to enable the Web Adapter Cache Key Ignore by Query String feature switch and specify query strings in the toggle text field using a comma-separated list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note The toggle default is false (disabled). This default setting enables caching to occur, even when values are specified in the query string key field.