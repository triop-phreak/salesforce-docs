---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c2dd7decad604ae6e48e501bc387453c587f383e0f15219ce68f3047fac5320
title: Preassign Components to Regions on Page Designer Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_6_w7538000_page_des_init_comps_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_6_w7538000_page_des_init_comps_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb0cd0ac20ed44edb2a7d09f9c00fcbb5400337050a35c5ad23f2e7f1ab5e843
description: When developing a page type or component type, Page Designer developers can preassign components to regions. When a merchant creates the page in the Visual Editor, the preassigned components are already in the region. The merchant can remove or modify the preassigned components as necessary.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Preassign Components to Regions on Page Designer Pages

When developing a page type or component type, Page Designer developers can preassign components to regions. When a merchant creates the page in the Visual Editor, the preassigned components are already in the region. The merchant can remove or modify the preassigned components as necessary.

Why: Preassigning a region with components makes it easier for a merchant to create a page. For example, a page layout for a Product List Page can have a preassigned Product Grid component in the main region of the page. When the merchant creates a page using the Product List Page layout, the Product Grid is already in the main region. The merchant immediately knows that the Product Grid component is the appropriate component to use on the page. 

You can also preassign a Promotional Content component to one of the Product Grid’s own regions. Populating the Promotional Content component guides the merchant to use the component to highlight a particular promotion within the grid of product tiles on the page.

Preassigning a Product Tile component to a region within a Carousel component is another good use case. When merchants add the Carousel component to a page, the Carousel already contains a Product Tile component, making it clearer to the merchant how to configure the Carousel.

How: The developer uses the `default_component_constructors` property in the meta definition file for a page type or a component type to indicate which components are preassigned to a region.

#### See Also

- [Initialize a Region with a Component Already Populated](https://documentation.b2c.commercecloud.salesforce.com/DOC3/topic/com.demandware.dochelp/content/b2c_commerce/topics/page_designer/b2c_init_region_with_component.html)
- [SFRA Reference Components on GitHub (requires login)](https://github.com/SalesforceCommerceCloud/storefront-reference-architecture/tree/master/cartridges/app_storefront_base/cartridge/experience)