---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e2622555ad0c779a4ce6adbc4c5ee4c3f0908b699643e9ffaefcf66f7833f12
title: Product Hierarchy Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_product_management_configure_product_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_configure_product_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d833ef35f95ab4ded8ff02e073ce94550d7126f32c45aa1f8e7fd087b10a442
description: Product hierarchy provides a centralized view of all the products developed, marketed, and distributed by a life sciences organization. It helps product management admins and users drill down into each product right from the hierarchy, and view the details of each record. Add, remove, or edit products, product types, and product guidances directly from the hierarchy without switching between multiple tabs.
products:
  - Life Sciences
release: "264"
---
# Product Hierarchy Settings

Product hierarchy provides a centralized view of all the products developed, marketed, and distributed by a life sciences organization. It helps product management admins and users drill down into each product right from the hierarchy, and view the details of each record. Add, remove, or edit products, product types, and product guidances directly from the hierarchy without switching between multiple tabs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

If your Salesforce admin enables the Product Hierarchy business group filter, you see a custom view of the product tree that shows only the products in your business group.

An admin can only manage records where the Business Group value in the Life Science Marketable Product record matches the Business Group value in the User Additional Info record. Make sure that the Life Science Marketable Product and User Additional Info page layouts include the Business Group field.

By default, the product hierarchy view displays the first 500 results that match the product search. The maximum number of records displayed in the product hierarchy is 10000. In both cases, to refine the results, add more search keywords.

- **[Create Products from the Product Hierarchy View](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_search_create_edit_product_hierarchy_view.htm&release=264.0.0&type=5)**  
    The Product Hierarchy view emulates the market, therapeutic area, or SKU structure of Life Sciences organizations, providing complete visibility into an organization's entire range of products. This overview is useful for all the business functions that use products in various capacities, such as Visits and Sample Management. Search for products, create products, and edit or delete products directly from the Product Hierarchy view.
- **[Define Messages and Objectives for Product Detailing](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_define_messages_objectives.htm&release=264.0.0&type=5)**  
    Drive effective product strategies and detailing efforts with product messages and objectives. Messages and objectives are implemented together as product guidance, and help drive key points of emphasis and product activities aligned with broader business goals.

#### See Also

- [Get Your Org Ready for the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.")