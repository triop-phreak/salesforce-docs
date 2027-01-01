---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff27ef528c148b9d571d92b717dcee208ce6f16b4a0cb098d581b9b6cd1a02a3
title: Configure Product Fields for Search Results in a B2B Commerce Store (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_configure_product_fields_for_search_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_configure_product_fields_for_search_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41d4872bf27996c5738f61ffa3797e9f13d54ebfa73afe991669da06f99d1800
description: Configure the standard product fields that you want to display in the search results on your search, product, cart, and checkout pages.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure Product Fields for Search Results in a B2B Commerce Store (Beta)

Configure the standard product fields that you want to display in the search results on your search, product, cart, and checkout pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Displayable Fields is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Website Design**, and then click **Experience Builder**.
3. Open the search page.
4. In the Results component, in the Results Display section, click **Add Field**.
    
    You can add up to four standard product fields. You can’t configure category, custom, or individual variation attribute fields. Make sure that the standard product fields that you configure in Experience Builder are set up as displayable. See [Set Up Displayable Fields in Commerce (Beta)](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_displayable_fields.htm&release=264.0.0&type=5 "Set up the category, custom, and standard product fields that you want to enable as displayable on your search, product, cart, and checkout pages for B2B Commerce stores.").
    
    ![Configure product fields for search results in a Commerce store.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_configure_product_fields_for_search_results.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
    
    Note To configure displayable fields, you must use the Results component. The Results Grid component doesn’t support displayable fields.
5. To edit the field, click the field name. You can change the field, display name, text size, and text color.
6. Repeat these steps for each displayable field.
7. Publish your store.
    
    The fields are now visible to customers, but they aren’t enabled as displayable fields.

#### See Also

- [Enable Displayable Fields in Commerce (Beta)](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_displayable_fields.htm&release=264.0.0&type=5 "Enable displayable fields to decrease page load times and retrieve product data faster on search, product, cart, and checkout pages for B2B Commerce stores.")
- [LWR Store Components](https://help.salesforce.com/s/articleView?id=commerce.comm_components.htm&release=264.0.0&type=5 "B2B stores created with the unified Commerce Store template share the same Commerce components in Experience Builder.")