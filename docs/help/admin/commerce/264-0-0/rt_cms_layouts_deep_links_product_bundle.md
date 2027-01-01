---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 944d8f0e590094110dfb9a0e79c7d37382d41585dba7bd72dc96c055bcf6a1f8
title: Configure Product Bundle Deep Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_deep_links_product_bundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_product_bundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 909156fda8d99923533e6237c5cdce5624ba443260564940eae9bc73502c590c
description: Point of Sale product bundles are packages of related products or services offered together at a discounted price. This can encourage customers to buy more, providing convenience and value. Product bundles can be ingested as a feed or authored in the CMS.
products:
  - Commerce
release: "264"
---
# Configure Product Bundle Deep Links

Point of Sale product bundles are packages of related products or services offered together at a discounted price. This can encourage customers to buy more, providing convenience and value. Product bundles can be ingested as a feed or authored in the CMS.

- Modern POS App Build:
    - 6.x.x and above
    - 7.14.5 and above for Bundle PDP with BUY ALL
- Platform Support: iPad, iPhone
- Offline Support: No

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note This topic describes the legacy product bundle experience for Point of Sale. These bundles remain supported for existing customers, but they aren't part of the current product bundle feature. For the current product bundles, see [Product Bundles in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_product_bundles.htm&release=264.0.0&type=5 "A product bundle groups a parent item with required child items. It sells, returns, and ships as one unit.").

## Author in CMS

1. Go to Products > Product Bundles.
2. Click the Plus icon.
3. Complete the required fields and click SAVE.
    
    Note: A bundle can contain up to 50 products and respects the order of products that is defined in the CMS.

## Uploading Products from File

If you have a list of product IDs you can import these IDs from a CSV file as per the requirement in the product bundle feed. Additionally, note that variant IDs are required to successfully add bundle items to the cart. For more information, see [Product Bundles Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_product_bundles.htm&release=264.0.0&type=5 "Product bundles in Point of Sale consist of Shop-the-Look and selling multiple items as a set.").

## Create a Deep Link to a Product Bundle

After you have ingested product bundles via a feed or authored product bundles in CMS, you can create a product bundle deep link. By default, the app will show the first 100 bundles when the deep link is configured with no selected bundles.

## Create an Inline Deep Link

In the Layout Editor: Select a cell. Select Cell Content > Inline Deep Link in the toolbar.

1. Select Deep Link Type > Products > Bundles.
2. For Bundle Type select CMS authored.
3. Select a bundle.
4. Click SET DEEP LINK.
    
    The products from the CMS-authored bundle are displayed inline in a horizontally scrollable row.

Note: The inline bundles' deep link only supports CMS-ingested bundles.

## Create a Deep Link

In the Layout Editor: Select a cell. Select Deep Link in the toolbar. Select Deep Link Type > Products > Bundles. Select the Bundle Type.

1. (CMS authored) Select one bundle.
2. (Feed ingested) Select multiple bundles.
3. Select a bundle.
4. Click SET DEEP LINK.![The product bundles window showing options to select bundles and the bundle type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_deep_links_product_bundle_sattings.png)

## Authored in CMS (Product Display) Use Infinite Scroll in App

The deep link launches the product search page (aka PLP) and displays the products in the CMS-authored bundle. Additionally, this deep link will allow for additional products to get loaded into the search results page as the user scrolls to the bottom of the search results.

## Authored in CMS (Product Display)

The deep link launches the product search page (aka PLP) and displays the products in the CMS-authored bundle.

## Configure Bundle CTAs in PDP Layout

By default, the bundle PDP screen shows both the “Select your Styles” and “BUY ALL” CTA. These button titles can be configured from CMS and have options to hide “Select your Styles” if you want to prevent the purchase of individual items from a bundle.

## Hide Select Your Styles

1. Go to Layout Pages > Layouts Templates > PDP.
2. Edit the active PDP Layout.
3. Choose Advanced tab in the right options pane.
4. Go to Bundles Settings.
5. Disable “Show Bundle Select Individual Product”.
6. Choose Publish.

## Set Title for Bundles CTA

1. Go to Layout Pages > Layouts Templates > PDP .
2. Edit the active PDP Layout.
3. Choose the pencil icon on the “Add to Cart” CTA on the layout.
4. Set “Button Text ( Bundle - Select Individual Product)” to set Select your Styles CTA’s title.
5. Set “Button Text ( Bundle - BUY ALL ITEMS)” to set BUY ALL CTA’s title.
6. Choose Publish.

## Enable Selection by Default

1. Go to Layout Pages > Layouts Templates > PDP.
2. Edit the active PDP Layout.
3. Choose Advanced tab in the right options pane.
4. Go to Bundles Settings.
5. Enable “Enable Bundle Selection as Default” to have the item selected by default when choosing items in “Select your Styles” purchase flow.
6. Choose Publish.

## Bundled Products Section Title

1. Go to Layout Pages > Layouts Templates > PDP.
2. Edit the active PDP Layout.
3. Choose Advanced tab in the right options pane.
4. Go to Bundles Settings.
5. Set the title in "Bundled Products Section Title" (by default this section is titled "IN THIS LOOK").
6. Choose Publish.

## Configure Delete Complete Bundle From Cart

1. Go to Store Management > Store Settings.
2. Enable “Treat Each Item As Separate Line Item”.

## POS App Flow

Information about the behavior of this feature in the POS app.

## BUY ALL Bundle

BUY ALL Bundle checks the inventory of the items in the bundles and adds all items if they are in stock. The POS app checks the inventory for the selected/default order type (In-Store or Online). If one or more items are not in stock, the app will show an error message and suggest the user use the “Select your Styles” option to choose available individual items from the bundle.

## Select Your Styles From Bundle

Select Your Styles option in the bundle PDP allows users to choose required individual items that are in stock from a bundle and add them to the cart.

## Delete Bundle

The bundles can be deleted by choosing the delete icon from the cart screen. If it's part of a bundle, users will be asked if they want to select the complete bundle or just the product. The bundle is deleted from the cart depending on the user’s choice.