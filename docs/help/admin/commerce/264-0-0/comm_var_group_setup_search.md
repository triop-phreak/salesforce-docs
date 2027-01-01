---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b125c876848c3a6f602cc927af60355e08670ae00be3931a0c6db41d95611b5c
title: Configure How to Display Product Variation Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_var_group_setup_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_var_group_setup_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24080b5aaecdbdb69f9f3f899d0bc16ec66645dcfc3aa19ecd4ac276207466fc
description: Tailor how search results appear on your B2B store Product List page. You can opt to show only the parent product, only the best matching product, or all the variations of the parent product.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure How to Display Product Variation Search Results

Tailor how search results appear on your B2B store Product List page. You can opt to show only the parent product, only the best matching product, or all the variations of the parent product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Search**, and then click **Additional Settings**.
3. Under Display, click the pencil icon near Product Variation and select how you want to display products. See [Options for Displaying Product Variation Search Results](https://help.salesforce.com/s/articleView?id=commerce.comm_var_group_overview.htm&type=5&language=en_US)
    
    When Displayable Fields is activated, only the best match product is shown. See [Set Up Displayable Fields in Commerce (Beta)](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_displayable_fields.htm&type=5&language=en_US).
    
    If a product has attributes that can be grouped, these attributes take precedence over these two display settings: **Show parent product only** and **Show best match product only**. See [Create Attributes for Product Variations in B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_config_att_set.htm&type=5&language=en_US).
4. Save your changes.
    
    It can take up to 2 minutes for the change to take effect.
5. To enhance the buyer’s experience, if the Product Variation is set to **Show parent product only**, include a link under a parent product to guide shoppers directly to its variations. See [Connect a Parent Product to Its Variations on Your Store’s Search Result Page](https://help.salesforce.com/s/articleView?id=commerce.comm_var_group_setup_results_layout.htm&release=264.0.0&type=5 "To make it easier for buyers to find product variations, include a link under the parent product on the Product List page. The link takes buyers directly to the variations associated with the parent product.") .
    
    To guide shoppers to parent product instead, select the **Navigate to Parent Product** option in the Results Display dropdown of the Results settings in Experience Builder.

#### See Also

- [Connect a Parent Product to Its Variations on Your B2B Store’s Search Result Page](https://help.salesforce.com/s/articleView?id=commerce.comm_var_group_setup_results_layout.htm&release=264.0.0&type=5 "To make it easier for buyers to find product variations, include a link under the parent product on the Product List page. The link takes buyers directly to the variations associated with the parent product.")