---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00760d9ad54bbb0af5232d481a6248f590203c8fc08a6a8e3d1538e0860ba61b
title: Content Assets in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_content_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_content_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 854e7914e24d66f9774b28abacfa412ff32b2347cf7b4b178e1c92522421a2a7
description: Salesforce B2C Commerce supports a wide variety of content assets, including HTML text, graphics, and video. You use content assets to provide your customers non-product related information such as customer support pages, special sales, size charts, and gardening tips.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Content Assets in B2C Commerce

Salesforce B2C Commerce supports a wide variety of content assets, including HTML text, graphics, and video. You use content assets to provide your customers non-product related information such as customer support pages, special sales, size charts, and gardening tips.

Content assets are stored in libraries and folders for easy retrieval. Create content assets or import existing content assets. You can also use content delivery networks (CDN).

In Page Designer, you can bind a component attribute to a content asset attribute. Updates to the content asset automatically propagate to every page that uses it. For more information, see [Content Asset Data Binding in Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_pd_content_asset_binding.htm&release=264.0.0&type=5 "With content asset data binding, you author a piece of content once and reuse it across many B2C Commerce Page Designer components and pages, so a single edit to the content asset updates everywhere it appears. Find out how data binding works, which attributes you can bind, and how visibility and localization behave.").

## B2C Commerce Content and Libraries

If you want to use B2C Commerce's content and library facilities, use Business Manager to:

- Create and Manage Shared Libraries
- Create a Library Folder
- Assign a Site to a Library
- Copy Private Library Contents into a shared library
- Define a folder structure and organize non-product content within that structure
- Import content assets and library structure into your libraries
- Create and edit content assets
- Customize content asset behavior

## Content Delivery Network (CDN)

Use your (external) content delivery network (CDN) with B2C Commerce to deliver static and Dynamic Imaging Service (DIS) content to your customers. And you can use a CDN that is embedded within B2C Commerce.

To use a CDN, configure Business Manager for:

- the Embedded CDN
- an External CDN

#### See Also

- [Manage Content Assets in B2C Commerce (Video)](https://salesforce.vidyard.com/watch/21E2Y7FBRiApERL9GmcaAm)