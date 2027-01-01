---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e8f7c2516ade7c1e370401759d3d2fff7a77002cae05df2bd32143728502e13
title: Enable Displayable Fields in Commerce (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_enable_displayable_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_enable_displayable_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffa8d3850a4a3349b562d690313f236bd58872deb46c0229dedf82db064f0d0b
description: Enable displayable fields to decrease page load times and retrieve product data faster on search, product, cart, and checkout pages for B2B Commerce stores.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable Displayable Fields in Commerce (Beta)

Enable displayable fields to decrease page load times and retrieve product data faster on search, product, cart, and checkout pages for B2B Commerce stores.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Displayable Fields is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

1. In the navigation sidebar, select any store from the **Store** dropdown.
2. Select **Settings** | **Store**, and then click **Displayable Fields**.
3. Turn on **Displayable Fields**.
    
    This setting applies to all stores in your org. However, if a product is marked as Not Searchable, direct links to the Product Detail page don’t work when you enable displayable fields. See [Mark Products as Searchable or Not Searchable](https://help.salesforce.com/s/articleView?id=commerce.comm_search_mark_products.htm&language=en_US).
    
    ![Enable displayable fields in Commerce.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_enable_displayable_fields.png)
4. Update the search index using the Full Update method.
    
    It’s important to fully rebuild the index after product updates. If Product Suggestions is enabled and you don’t update the full index, the suggested product names and images that appear below the search bar might not match the names on the Product List page. Displayable fields can increase the time needed to update the index. See [Update the Commerce Search Index](https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&release=264.0.0&type=5 "Update your search index so that changes to your products appear on your search and category pages. You can manually update the index or turn on automatic system updates.").

#### See Also

- [Set Up Displayable Fields in Commerce (Beta)](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_displayable_fields.htm&release=264.0.0&type=5 "Set up the category, custom, and standard product fields that you want to enable as displayable on your search, product, cart, and checkout pages for B2B Commerce stores.")
- [Configure Product Fields for Search Results in a B2B Commerce Store (Beta)](https://help.salesforce.com/s/articleView?id=commerce.comm_configure_product_fields_for_search_results.htm&release=264.0.0&type=5 "Configure the standard product fields that you want to display in the search results on your search, product, cart, and checkout pages.")
- [Search Suggestions for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_search_search_suggestions.htm&release=264.0.0&type=5 "Search suggestions offer term and product suggestions, making it easier and faster for buyers to find relevant items.")