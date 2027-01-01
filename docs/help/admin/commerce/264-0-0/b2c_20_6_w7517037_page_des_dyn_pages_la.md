---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49974805e6f8077ce7507b5a088dc4387bd0f4c825868fe602ce8940a07d7b4a
title: Create Templates for Product List and Product Detail Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_6_w7517037_page_des_dyn_pages_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_6_w7517037_page_des_dyn_pages_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e523068e24b42147cc609a89125ff6ffd439f7f892821171422062c359ac925
description: With Page Designer’s new dynamic page feature, you can easily create rich, engaging templates for Product Detail or Product List pages. You can assign the template to multiple categories. When a Product List or Product Detail page is rendered in the storefront for one of the assigned categories, the template page is displayed, populated with the appropriate product information.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create Templates for Product List and Product Detail Pages

With Page Designer’s new dynamic page feature, you can easily create rich, engaging templates for Product Detail or Product List pages. You can assign the template to multiple categories. When a Product List or Product Detail page is rendered in the storefront for one of the assigned categories, the template page is displayed, populated with the appropriate product information.

Why: Set up a Product List or Product Detail template page one time, with layout, components, text, and graphics customized for your storefront. There’s no need to create a separate page for every category. Categories you assign to the template page are automatically rendered using the template.

How: Using our new wizard, create the template page using a page layout designated for Product List or Product Detail pages. Add components to create the look you want. Now developers can incorporate content in components that’s different depending on which category is rendered on the page. For example, a dynamic headline banner component displays the name and image for whatever category is rendered on the page, without any configuration required. You can override the dynamic content in the component. For example, you can specify that the headline banner displays a name or image that's different from the name and image of the category rendered on the page.

During page creation or later in Page Settings, assign the template page to one or more of the categories defined in your site’s catalog. 

#### See Also

- [Create a Page Using the Page Designer Visual Editor](https://documentation.b2c.commercecloud.salesforce.com/DOC3/topic/com.demandware.dochelp/content/b2c_commerce/topics/page_designer/b2c_create_page.html)
- [Develop a Dynamic Page](https://documentation.b2c.commercecloud.salesforce.com/DOC3/topic/com.demandware.dochelp/content/b2c_commerce/topics/page_designer/b2c_develop_dynamic_page.html)