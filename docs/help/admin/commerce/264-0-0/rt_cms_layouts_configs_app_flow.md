---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a6e0dd1249191ae560583f76b66bd1c1fbe6fe5d0ebda3aa7896f836042f5b1
title: POS App Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_app_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_app_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a530100c0dc580ee25818ad7d8032c62fc43c7008e2b0f39f8a89917b7f3b5b
description: After a reset, users can retrieve a specific Point of Sale App Config using a token or opt for the default configuration. Token retrieval takes precedence only if the register and associate are not targeted by any app config segmentation rules, ensuring a tailored user experience. Once logged in, the app config name is visible on the cart screen, providing transparency and control.
products:
  - Commerce
release: "264"
---
# POS App Flow

After a reset, users can retrieve a specific Point of Sale App Config using a token or opt for the default configuration. Token retrieval takes precedence only if the register and associate are not targeted by any app config segmentation rules, ensuring a tailored user experience. Once logged in, the app config name is visible on the cart screen, providing transparency and control.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Token-based retrieval will not supersede any app config segmentation rules that target this register or associate–that is, only if the register and associate are not in any app config’s segment will the token retrieval take precedence after login.

![A screenshot shows the request for a staging token at login.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_configs_staging_token_request.png)

Once logged in, the app config name is viewable from the cart screen.

![App config name highlighted in the POS app cart screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_configs_app_name_in_cart.png)