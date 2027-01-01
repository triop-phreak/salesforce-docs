---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22849036bc913134002e466b25299393aab5600f9728ce81d7c755e6468c603b
title: Add a Content Security Policy (CSP) Trusted Site for the Commerce Einstein Domain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_einstein_csp_trusted_site_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_csp_trusted_site_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 805c74304ed81b9fbf43a931f124e664731b05b47859b53491440858896d6162
description: Before you turn on storefront activity tracking and semantic search, add a trusted URL for the Commerce Einstein domain.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Add a Content Security Policy (CSP) Trusted Site for the Commerce Einstein Domain

Before you turn on storefront activity tracking and semantic search, add a trusted URL for the Commerce Einstein domain.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Add a [trusted URL](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5&language=en_US) with these settings.

1. For URL, enter https://api.cquotient.com.
2. In the Content Security Policy (CSP) Settings section, for context, select **All**.
3. Select the **connect-src (scripts)** CSP directive.
4. Select the **img-src (images)** CSP directive.

#### See Also

- [Enable Commerce Einstein](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_deploy.htm&release=264.0.0&type=5 "Commerce Einstein features personalize shopper experiences, increase merchandiser productivity, and improve conversion. Enable Commerce Einstein so that merchandisers can turn on storefront activity tracking, turn on semantic search, and configure Einstein recommendations. Commerce Einstein deployment can take up to 24 hours to complete.")
- [Enable Storefront Activity Tracking](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_activity_tracking_enable.htm&release=264.0.0&type=5 "Storefront activity tracking captures browser-based, real-time buyer or shopper activities in your store, unless settings are explicitly changed by the buyer or shopper. Storefront activity tracking requires a Content Security Policy (CSP) trusted site for the Commerce Einstein domain.")
- [Enable Semantic Search for Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_enable_semantic_search.htm&release=264.0.0&type=5 "Semantic search improves your search results by matching and returning items that are semantically related to a query. Semantic search requires a Content Security Policy (CSP) trusted site for the Commerce Einstein domain.")