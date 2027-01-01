---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b22090bb8217a71b13d9b8ebf008b1036c05b00ca2ad601c7b5fda1db0cccf9
title: Content Asset Data Binding in Page Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_pd_content_asset_binding.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_pd_content_asset_binding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e38eb205b62a0ff7937986fc739749d7e70d30fa9db113b012158649461e784c
description: With content asset data binding, you author a piece of content once and reuse it across many B2C Commerce Page Designer components and pages, so a single edit to the content asset updates everywhere it appears. Find out how data binding works, which attributes you can bind, and how visibility and localization behave.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Content Asset Data Binding in Page Designer

With content asset data binding, you author a piece of content once and reuse it across many B2C Commerce Page Designer components and pages, so a single edit to the content asset updates everywhere it appears. Find out how data binding works, which attributes you can bind, and how visibility and localization behave.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

A bound component reads its content from a content asset at runtime rather than from text or HTML typed into the component. The content asset becomes the single source for that content, and the component reflects the asset's current value on every page where the component appears.

For example, create a "Free Shipping" banner as a content asset, then bind that content asset to banner components on your home page, product pages, and checkout page. When you update the content asset, the change appears everywhere you use the content asset.

Data binding provides these benefits:

- **Content reusability**: The same content asset can be used in multiple components and pages without duplicating content.
- **Centralized updates**: When you update a content asset, the changes automatically appear on every page that uses it.
- **Reduced maintenance**: You don't manually update the same content in multiple places.
- **Separation of content and presentation**: Content authors can manage content in content assets while merchandisers focus on page layout and design.

These attributes are available for data binding.

Only attributes in the **Content** section of a content asset are available for binding. To make more attributes bindable, add custom attribute definitions to the Content attribute grouping. Click **App Launcher** ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then go to **Administration** | **Site Development** | **System Object Types** | **Content**, create an attribute definition, and add it to the Content attribute grouping.

Visibility and localization work as follows:

- Visibility rules (scheduling and customer groups) apply to the component, not the content asset. To control when content appears, configure visibility on the component.
- Content asset localization is managed separately from page localization. To provide localized content, create locale-specific versions of your content assets. The component itself also must be localized.

#### See Also

- [Bind Component Attributes to Content Assets](https://help.salesforce.com/s/articleView?id=cc.b2c_pd_bind_content_asset.htm&release=264.0.0&type=5 "Bind a component attribute to a content asset attribute in B2C Commerce Page Designer so the component dynamically displays the content asset's data.")