---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faa95eede64e94d062fd03961cae4c7ae464fff452d3029fdfa710f5aece1b10
title: Displayable Fields for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_displayable_fields_top.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_displayable_fields_top.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f84ac7fa5fea68cfbe1346a162bef8a1f5dc6c90a29bbd3a466a1b7472df162
description: Displayable fields help to decrease page load times and retrieve product data faster on search, product, cart, and checkout pages.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Displayable Fields for B2B Stores

Displayable fields help to decrease page load times and retrieve product data faster on search, product, cart, and checkout pages.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)

Important Displayable fields are supported only by the [Product Search GET Connect API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_search_products.htm) (`GET /commerce/webstores/{webstoreId}/search/products`). The [Product Search POST Connect API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_product_search.htm) doesn't support displayable fields. The POST API doesn't receive new Search features, so use the GET API for displayable fields and for newer Search capabilities.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

- **[Set Up Displayable Fields in Commerce (Beta)](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_displayable_fields.htm&release=264.0.0&type=5)**  
    Set up the category, custom, and standard product fields that you want to enable as displayable on your search, product, cart, and checkout pages for B2B Commerce stores.
- **[Configure Product Fields for Search Results in a B2B Commerce Store (Beta)](https://help.salesforce.com/s/articleView?id=commerce.comm_configure_product_fields_for_search_results.htm&release=264.0.0&type=5)**  
    Configure the standard product fields that you want to display in the search results on your search, product, cart, and checkout pages.
- **[Enable Displayable Fields in Commerce (Beta)](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_displayable_fields.htm&release=264.0.0&type=5)**  
    Enable displayable fields to decrease page load times and retrieve product data faster on search, product, cart, and checkout pages for B2B Commerce stores.
- **[Configure Displayable Fields in Commerce (Beta)](https://help.salesforce.com/s/articleView?id=commerce.comm_configure_displayable_fields.htm&release=264.0.0&type=5)**  
    Before you enable displayable fields for your B2B Commerce org, you must set up displayable fields in the Commerce App and configure product fields in Experience Builder for all of your stores. You can complete steps 1 and 2 in either order, but the product fields that you configure in Experience Builder must be set up as displayable before you enable displayable fields to see improvements on your search, product, cart and checkout pages.