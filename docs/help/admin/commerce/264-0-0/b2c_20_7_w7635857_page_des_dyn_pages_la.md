---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f6bde381d587fce6bc7cca277ae37444ea29c558dd98b9a5079ce7dcea5f8a8
title: Create and Manage Dynamic Pages More Efficiently
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_7_w7635857_page_des_dyn_pages_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_7_w7635857_page_des_dyn_pages_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 677e54504feb08351001b64e05caf55e118ef91cda27eae0ab9d6c016c60fc7b
description: Dynamic pages are typically implemented as Product List or Product Detail pages for which the content changes based on which category or product is rendered. With this version, you can create and manage these pages more efficiently.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create and Manage Dynamic Pages More Efficiently

Dynamic pages are typically implemented as Product List or Product Detail pages for which the content changes based on which category or product is rendered. With this version, you can create and manage these pages more efficiently.

What: When you open a dynamic Product List page, a category is now preselected in the preview settings and rendered in the page. Typically, the first category assigned to the page is selected. Previously, you had to go to the preview settings and select a category. If no category is assigned to the page, or if a page uses product as its dynamic attribute, you must configure a setting in preview.

For Product List pages, or other dynamic pages for which the dynamic attribute is category, you can specify when components appear on a page based on the category rendered. For example, you can specify that one component appear on the page when the men’s clothing category is rendered and a different component appear for women’s clothing. To configure component visibility, the merchant selects Targeting in the component dropdown and then chooses one or more categories. If the merchant selects multiple categories, the component is visible whenever any of the categories are rendered.

The list of Page Designer pages in the visual editor includes two new columns for dynamic pages that indicate the purpose of the page and the categories assigned to the page.

![List of Page Designer pages.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/20_7/page_designer_page_list.png)

When you click the SEO tab in the Page Settings window for a dynamic Product List or Product Detail page, a link to the Page Meta Tag Rules feature in Business Manager is displayed. Use the Page Meta Tag Rules to specify which HTML meta tags are rendered with the page.

![Page Meta Tag Rules](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/20_7/page_des_SEO.png)

#### See Also

- [Create a Page Using the Page Designer Visual Editor](https://documentation.b2c.commercecloud.salesforce.com/DOC3/topic/com.demandware.dochelp/content/b2c_commerce/topics/page_designer/b2c_create_page.html)
- [Create Page Meta Tag Rules](https://documentation.b2c.commercecloud.salesforce.com/DOC3/topic/com.demandware.dochelp/content/b2c_commerce/topics/search_engine_optimization/b2c_creating_page_meta_tag_rules.html)
- [Manage Component Visibility on Product List and Product Detail Template Pages](https://documentation.b2c.commercecloud.salesforce.com/DOC3/topic/com.demandware.dochelp/content/b2c_commerce/topics/page_designer/b2c_manage_component_visibility_dyn_pages.html)