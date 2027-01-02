---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2c5e0a42cd8ce0827a0bad9c15789a71bc8b632532757f35f1dd88ad1062ace
title: Community Product Image Wrapper
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/images/b2c-dynamic-imaging-community-wrapper.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-community-wrapper.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d49b4130d2d773949f4587cb78449bd4603d382147d06e1d5726f26687c669e9
products:
  - B2C Commerce
---
# Community Product Image Wrapper

In B2C Commerce, the open-source `dis-product-image-wrapper` project helps some Salesforce Reference Architecture (SFRA) and SiteGenesis projects centralize product image parameters and use JavaScript helpers. It isn't a required replacement for `URLUtils` and `MediaFile`.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm)

For the recommended path, see [Dynamic Imaging Service](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md). For the API reference, see [URLUtils](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URLUtils.html) and [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.html). These sections describe only the community cartridge.

## What the Project Provides

In B2C Commerce, the project documents a `plugin_dis` cartridge, JSON configuration of view types (for example, large, medium, and small dimensions), and a helper such as `ProductImageDIS` to obtain image objects in Internet Store Markup Language (ISML). Behavior and file names in the repository can change between releases. Use the current README and wiki on the repository, not a printed line number or path from an older document.

## Repository and Access

In B2C Commerce, use the current repository and wiki.

- Repository: [SalesforceCommerceCloud / dis-product-image-wrapper](https://github.com/SalesforceCommerceCloud/dis-product-image-wrapper) on GitHub
- Wiki (when published): [dis-product-image-wrapper wiki](https://github.com/SalesforceCommerceCloud/dis-product-image-wrapper/wiki) for template lists and project-specific changes
- Access can require a GitHub account, two-factor authentication, and Commerce community processes described in the repository. Follow the instructions there when they change. Don't copy credential steps from an outdated PDF or guide.

## SFRA Enablement

In B2C Commerce, the current repository documentation supersedes this outline. Steps that use `plugin_dis`, `ProductImageDIS.js`, or `image_config_DIS.json` describe the typical community layout at the time of writing. File names and locations can change.

1. Clone the current repository from GitHub.
2. Click App Launcher, and then select **Administration > Sites > Manage Sites**. Add `plugin_dis` to the cartridge path before `app_storefront_base`. For example: `app_mystorefront:plugin_dis:app_storefront_base`.
3. Configure view types and dimensions in a JSON file such as `image_config_DIS.json` under a cartridge you own. A typical file defines view types (for example large, medium, small, and swatch), optional `viewTypeMapping` so smaller view types derive from a larger source, and `missingImages` fallbacks.
4. Upload high-resolution source images (for example, 2400 by 2400 pixels for product hero images) with [Assign Images to Products](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_images.htm&type=5). Don't use [Import & Export](https://help.salesforce.com/s/articleView?id=cc.b2c_catalog_object_import_export.htm&type=5) to assign a product image. Use [Import & Export Products and Catalogs](https://help.salesforce.com/s/articleView?id=cc.b2c_catalog_object_import_export.htm&type=5) only for a bulk catalog import, and only when the repository documents that path. Associate each image with a view type on the catalog, such as large.
5. In ISML, call the project's helper, for example `ProductImageDIS.getImage(product, viewType, index)`, and use the returned object's `getURL()`, `alt`, and `title` properties when writing the `img` tag.
6. Verify that generated URLs use your storefront vanity domain, include `/dw/image/v2/` where a transform applies, and match the sizes you configured. See [Troubleshooting and Migration](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-troubleshooting.md) if a request returns 4xx, a timeout, or a broken image.

## SiteGenesis Enablement

In B2C Commerce, SiteGenesis projects follow the same cartridge install, but template updates are manual. Example cartridge path: `app_mystorefront:plugin_dis:sitegenesis_controllers:sitegenesis_core`. Update product image calls in the storefront templates the wiki lists. High-traffic templates typically include the product detail page, product tile, cart and mini-cart, checkout summary, and product email. Prefer a pattern-based replacement. Look for the existing image lookup and replace it with a call that goes through the helper, rather than line-number instructions from an older implementation guide, because the base SiteGenesis templates have changed.

## See Also

- [Dynamic Imaging Service](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md)
