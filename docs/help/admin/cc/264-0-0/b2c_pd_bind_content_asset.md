---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33e6683e003652983645807e919887f3129d4f3440d293f7e4aca7f280c96177
title: Bind Component Attributes to Content Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_pd_bind_content_asset.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_pd_bind_content_asset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8bd597c3a314bb98bc17657d44b20198584b265f2f6253904e07ffea4b30de8
description: Bind a component attribute to a content asset attribute in B2C Commerce Page Designer so the component dynamically displays the content asset's data.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Bind Component Attributes to Content Assets

Bind a component attribute to a content asset attribute in B2C Commerce Page Designer so the component dynamically displays the content asset's data.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

An administrator must enable the **Enable Page Designer Data Binding** feature switch. In Business Manager, click **App Launcher** ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Global Preferences** | **Feature Switches**.

Create the content asset you want to use before beginning. For more information, see [Create a Content Asset in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_content_asset.htm&release=264.0.0&type=5 "Create content assets that include text, images, and links via URLs. You can also import content assets from external sources. See Content Asset Types."). If the content asset is offline, Page Designer displays a warning that the content won't appear in the storefront.

1. From the Page Designer visual editor, select a component.
    
    The component settings open on the **Properties** tab.
2. On the **Properties** tab, click **Select Content Asset**.
    
    A content asset picker opens, displaying available content assets.
3. Search for or browse to the content asset you want to use.
    
    Filter content assets by name or ID.
4. Select the content asset, and then click **Apply**.
    
    The content asset is now associated with the component.
5. (Optional) Bind a component attribute to a content asset attribute.
    1. Click the data binding icon ![Data binding icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/databinding.png) next to the component attribute.
    2. Select the content asset attribute from the dropdown menu.
        
        The dropdown shows only attributes from the content asset's **Content** section that have a compatible type (text to text, string to string, or rich text to HTML) and contain content.
6. Click **Save** to save your changes.

The component now displays content from the selected content asset. The bound attribute becomes read-only.

- To select a different content asset, click **Change Selection**.
- To remove the binding and enter content manually, click **Unassign Content Asset Attribute**.
- To edit the content asset itself, click the content asset name (shown as a link) on the **Properties** tab.

#### See Also

- [Content Asset Data Binding in Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_pd_content_asset_binding.htm&release=264.0.0&type=5 "With content asset data binding, you author a piece of content once and reuse it across many B2C Commerce Page Designer components and pages, so a single edit to the content asset updates everywhere it appears. Find out how data binding works, which attributes you can bind, and how visibility and localization behave.")