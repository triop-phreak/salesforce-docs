---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e272a4ea139f8b0d45b5dbe1bc8a45c12b64caf0e592edc239ecf2e716989aac
title: Connect a Parent Product to Its Variations on Your B2B Store’s Search Result Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_var_group_setup_results_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_var_group_setup_results_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 330bcdcf5e784ee5f40798e1ab5a19526498a05f4c6be107c0f2548f3f9e562f
description: To make it easier for buyers to find product variations, include a link under the parent product on the Product List page. The link takes buyers directly to the variations associated with the parent product.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Connect a Parent Product to Its Variations on Your B2B Store’s Search Result Page

To make it easier for buyers to find product variations, include a link under the parent product on the Product List page. The link takes buyers directly to the variations associated with the parent product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Website Design**, and then click **Experience Builder**.
3. In Experience Builder, open Search or the Category Details page, and click the **Results** component.
    
    Each storefront instance of the Results component is independent from other component instances. So you must set up properties on each storefront instance.
4. In the component property editor, under Results Display, click **Add Field**, and click the new field.
5. In the Edit Field panel, for Field, select **Variation Attributes**.
6. Select **Show link to more options** so buyers can click the link to navigate from a parent product to its child variations.
7. Enter the other Edit Field properties, and save your changes.
    
    ![Variation grouping properties in the Results Layout property editor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/results_layout_variation_grouping.png)
8. Select **Show Call To Action Button**, and enter the button text.
    
    Buyers can click the button, but clicking anywhere in the card takes them to a view of the parent product’s variations.
9. In Experience Builder, click **Publish** to add the changes to your store.

#### See Also

- [Configure How to Display Product Variation Search Results](https://help.salesforce.com/s/articleView?id=commerce.comm_var_group_setup_search.htm&release=264.0.0&type=5 "Tailor how search results appear on your B2B store Product List page. You can opt to show only the parent product, only the best matching product, or all the variations of the parent product.")