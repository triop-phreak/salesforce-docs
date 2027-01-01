---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d029ff2a59dc0bdc96847af337c23847f7fcbf60ad8df6733c7faedd3778ca94
title: Faceted Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_faceted_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_faceted_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e339912c68865e00ec8ef1a1c02900f9770ea3aaebcf0a5aa505376bd533ec4
description: Faceted search improves the search experience by allowing users to refine search results using multiple criteria, such as price, brand, or color. This feature lets customers quickly narrow down extensive product catalogs to find exactly what they need with fewer clicks. By simplifying the discovery process, faceted search saves users time and effort, ensuring greater search accuracy and efficiency, particularly in large catalogs.
products:
  - Revenue Cloud
release: "264"
---
# Faceted Search

Faceted search improves the search experience by allowing users to refine search results using multiple criteria, such as price, brand, or color. This feature lets customers quickly narrow down extensive product catalogs to find exactly what they need with fewer clicks. By simplifying the discovery process, faceted search saves users time and effort, ensuring greater search accuracy and efficiency, particularly in large catalogs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

Standard or custom fields on the Product object can be filterable. Additionally, you can make the fields that are common to the Product Attribute Definition object and Product Classification Attribute objects filterable.

Facets are nothing but filters. Facets that you configure are rendered as filters on product discovery product list page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

Only Boolean, pick list, and multipicklist fields are filterable.

- **[Configure Filterable Fields & Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_filterable_fields_attributes.htm&release=264.0.0&type=5)**  
    Specify the fields and attributes that your sales reps can use as filters on the product discovery product list page. By configuring filterable fields and attributes, you help sales reps quickly narrow down search results to find the products they need.
- **[Configure the Number of Facets Displayed](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_the_number_of_facets_displayed.htm&release=264.0.0&type=5)**  
    You can now define a facet limit to control the number of dynamic facets shown on your Product Discovery list page. In addition, you can also define the number of values shown for each facet. This feature overrides the default display, ensuring only the specified number of facets are visible.
- **[Verify the Facets on the Product Discovery Product List Page](https://help.salesforce.com/s/articleView?id=ind.product_catalog_verify_the_facets_on_the_product_discovery_product_list_page.htm&release=264.0.0&type=5)**  
    Now that we have set up filterable fields and attributes, let's check the facets on the product discovery product list page. We want to see how the search experience has changed with the facets configured.
- **[Configure Dynamic Product Facets](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_dynamic_product_facets.htm&release=264.0.0&type=5)**  
    With Dynamic Product Facets, your users can find products faster on the Product Discovery List page. Dynamic Product Facets automatically selects, orders, and shows the most relevant facets, including the category facet.