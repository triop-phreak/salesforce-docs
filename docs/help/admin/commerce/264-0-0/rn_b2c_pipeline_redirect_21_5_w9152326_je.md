---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41dfc828be8c4aab8068e5474f31abae378ea11220b247e70db5b9453d642021
title: Category Search Pipeline Redirects to SEO-Friendly Category URL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_pipeline_redirect_21_5_w9152326_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_pipeline_redirect_21_5_w9152326_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48051a7becb397f7e15918258ce8d58356b492342a0b2fe7bb71885afd01c65b
description: A category search pipeline URL with the "cgid" parameter now automatically redirects to the SEO-friendly URL defined in the URL Rules module or category URL override.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Category Search Pipeline Redirects to SEO-Friendly Category URL

A category search pipeline URL with the "cgid" parameter now automatically redirects to the SEO-friendly URL defined in the URL Rules module or category URL override.

The change results in a new behavior for URL redirect, while retaining and improving the SEO value of URLs.

For example: A request for Womens category `https://localhost/s/SiteGenesis/search?cgid=womens&lang=en_US` redirects to the SEO-friendly URL `https://localhost/s/SiteGenesis/womens/?lang=en_US` as defined in Business Manager URL Rules.