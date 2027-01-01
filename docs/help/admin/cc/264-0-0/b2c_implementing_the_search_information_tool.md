---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c62fea3df93d63f765adf0b781b38803c84aa74a5f86670bec79d7c2510bba47
title: Enable the Search Information Tool for Storefront Toolkit in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_implementing_the_search_information_tool.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_implementing_the_search_information_tool.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e58b3d21cd262c09316f732ece6acc5c71039f135c1a55703fa5484a2abd2293
description: To enable the Search Information tool, your site must correctly implement the <isobject> tag in the storefront Internet Store Markup Language (ISML) templates. The Search Results and Product Search Model windows appear only after the <isobject> tag is in the templates. This tag doesn't apply to Storefront Next or Composable Storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Enable the Search Information Tool for Storefront Toolkit in B2C Commerce

To enable the Search Information tool, your site must correctly implement the `<isobject>` tag in the storefront Internet Store Markup Language (ISML) templates. The Search Results and Product Search Model windows appear only after the `<isobject>` tag is in the templates. This tag doesn't apply to Storefront Next or Composable Storefront.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Search Results Window in B2C Commerce

In B2C Commerce, to show the Search Results window, the ISML template that loops over search results in your site must include the `isobject` tag configured as:

`<isobject object="object" view="searchhit">`, for example `<isobject object="${LoopProductHit}" view="searchhit">`.

When view = “searchhit”, pass an object of type `ProductHit`. This tag is also required to collect Analytics for the object.

The SiteGenesis and Salesforce Reference Architecture (SFRA) reference applications implement the `isobject` tag as required for the Search Results window. For an ISML storefront other than SiteGenesis or SFRA, implement the `isobject` tag as described to see the Search Results window. For Storefront Next, see [Preview Your Storefront in Business Manager with Shopper Context](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-storefront-preview.html). For Composable Storefront, see [Preview Your Storefront in Business Manager](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/storefront-preview-bm.html).

This tag doesn't apply to Storefront Next or Composable Storefront.

## Product Search Model Window in B2C Commerce

In B2C Commerce, the SiteGenesis and SFRA reference applications don't implement the `isobject` tag as required for the Product Search Model window. For a storefront rendered with ISML templates, including SiteGenesis and Salesforce Reference Architecture (SFRA), implement the `isobject` tag as described to see the Product Search Model window. For Storefront Next, see [Preview Your Storefront in Business Manager with Shopper Context](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-storefront-preview.html). For Composable Storefront, see [Preview Your Storefront in Business Manager](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/storefront-preview-bm.html). To show the Product Search Model window, the search model must include an `isobject` tag configured as:

`<isobject object="object" view="none">`, for example `<isobject object="${ProductSearchModel}" view="none">`.

This tag doesn't apply to Storefront Next or Composable Storefront.

#### See Also

- [Open the Search Information Tool in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_search_information_tool.htm&release=264.0.0&type=5 "Use the Search Information Tool to see how a B2C Commerce product search was interpreted and how the results were ranked.")