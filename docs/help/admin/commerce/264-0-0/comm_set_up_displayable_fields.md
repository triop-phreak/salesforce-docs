---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f147bc90460905db1d5c3b6d514d030235aac26000f0c200b0fc819669a8c9a2
title: Set Up Displayable Fields in Commerce (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_set_up_displayable_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_displayable_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b77308e5c0519815a4f39d777b8df14699cce264bcbba7fddc28c6055489ac9e
description: Set up the category, custom, and standard product fields that you want to enable as displayable on your search, product, cart, and checkout pages for B2B Commerce stores.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set Up Displayable Fields in Commerce (Beta)

Set up the category, custom, and standard product fields that you want to enable as displayable on your search, product, cart, and checkout pages for B2B Commerce stores.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Displayable Fields is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Store**, and then click **Displayable Fields**.
    
    To ensure a consistent experience across all store pages when enabling displayable fields, select the **Show best match product only** option in the Product Variation Display Settings. If you don’t select this option, some pages display the best match while other show the selected option instead. See [Configure How to Display Product Variation Search Results](https://help.salesforce.com/s/articleView?id=commerce.comm_var_group_setup_search.htm&release=264.0.0&type=5 "Tailor how search results appear on your B2B store Product List page. You can opt to show only the parent product, only the best matching product, or all the variations of the parent product.").
3. Click **Manage Fields**.
    
    ![Set up displayable fields in Commerce.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_set_up_displayable_fields.png)
4. To add a displayable field, click the ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/1cb2c_remove.png). To remove a displayable field, click ![Add button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/1cb2c_add.png).
    1. Add the Category Description, Category Name, Product Code, Product Description, Product Family, Product Name, and Product SKU fields.
        
        If you’re creating a new store, these fields are set up as displayable by default.
    2. Select any other fields that you want to use in your store as displayable fields.
        
        You can have up to 100 displayable fields. You can’t use the Auto Number, Roll-Up Summary, Geolocation, Text Area (Rich), and Text (Encrypted) custom fields as displayable fields.
5. Save your changes.

#### See Also

- [Configure Product Fields for Search Results in a B2B Commerce Store (Beta)](https://help.salesforce.com/s/articleView?id=commerce.comm_configure_product_fields_for_search_results.htm&release=264.0.0&type=5 "Configure the standard product fields that you want to display in the search results on your search, product, cart, and checkout pages.")
- [Enable Displayable Fields in Commerce (Beta)](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_displayable_fields.htm&release=264.0.0&type=5 "Enable displayable fields to decrease page load times and retrieve product data faster on search, product, cart, and checkout pages for B2B Commerce stores.")