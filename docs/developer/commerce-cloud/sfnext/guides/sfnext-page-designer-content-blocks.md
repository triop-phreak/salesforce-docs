---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7c373ee6a36e49ff11aac5af8602c471b5cd1ad3b84c7222368cae36d4f0765
title: Manage Content for Site-Wide Regions in Storefront Next with Content Blocks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-page-designer-content-blocks.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-page-designer-content-blocks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 542d175f85bf5cc46bbd12e0051e6d7b65b00d7f4b23bdb846baa5047900176f
products:
  - B2C Commerce
---
# Manage Content for Site-Wide Regions in Storefront Next with Content Blocks

Manage content consistently across your entire storefront by creating content blocks in site-wide regions, which include headers, the mega menu, and announcement banners. Instead of recreating content that appears across your entire storefront for each individual page, create the content once and apply it everywhere. Maintain brand consistency and save time when updating promotional messages or navigation elements that appear site-wide. Preview your changes directly from Page Designer without switching user interfaces.

## Enable Site-Wide Regions for Content Blocks

To enable site-wide regions for content blocks, first turn on a feature switch. If you have a version of Storefront Next template that's lower than v1.1, update the Storefront Next template to include new fields generate. Finally, deploy the cartridge containing the Page Designer metadata to your B2C Commerce instance.

### Use New Fields from the Storefront Next Template

The Site-Wide Regions for Content Blocks feature requires [Storefront Next template](https://github.com/SalesforceCommerceCloud/storefront-next-template) v1.1 or later, which includes new fields that this feature uses. If you built your storefront with v1.1 or later of the template, your storefront contains the new fields. Otherwise, add the new fields manually.

The new fields are:

- `embedded`: This field indicates whether the header component can contain a content block.
- `component_id`: This field identifies the header and is required for calling the `getComponent` B2C Commerce API (SCAPI) call to get the embedded content block in a page that's not in Page Designer—a page that's not a product detail or listing, about us, or home page. The get Component API endpoint is: `GET /experience/shopper-experience/v1/organizations/{organizationId}/components/{componentId}`. See [Shopper Experience](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-experience?meta=Summary) endpoints.
- `@RegionDefinition([ ])`: This decorator enables the addition of a content block inside the header or mega menu.

If you built with a version prior to v1.1 of [Storefront Next template](https://github.com/SalesforceCommerceCloud/storefront-next-template), add the new fields manually to the storefront.

1. In `/src/components/header/index.tsx`, add the `embedded` and `component_id` field to the header and megaMenu components. Also, add the `@RegionDefinition` decorators below the components, as follows.

   ```tsx
   @Component('header', {
       name: 'Header',
       group: 'Layout',
       description: 'Global site header with navigation, search, and cart',
       embedded: true,
       component_id: 'header',
   })
   @RegionDefinition([{ id: 'announcement', name: 'Announcement' }])

   @Component('megaMenu', {
    name: 'Mega Menu',
    group: 'Layout',
    description: 'Site-wide mega menu with per-category dropdown panel content slots',
    embedded: true,
    component_id: 'mega-menu',
    })
    @RegionDefinition([
        // One region per top-level category, keyed by category id via the `region_<id>` convention.
        // Edit this list to match your catalog's top-level category ids. Must stay an array literal —
        // the cartridge generator extracts regions via AST and only handles array-literal arguments.
        { id: 'region_women', name: 'Women' },
        { id: 'region_men', name: 'Men' },
        { id: 'region_kids', name: 'Kids' },
    ])
   ```

2. After you add the new fields, generate the cartridge for the Page Designer metadata. See [Generate Cartridges](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-page-designer.md#generate-cartridges).

3. Deploy the cartridge to your B2C Commerce instance. See [Deploy Cartridges](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-page-designer.md#deploy-cartridges).

## Add a Content Block in a Site-Wide Region

Add a content block to site-wide regions in the Content Block Editor. Site-wide regions include the header, the mega menu, and the announcement banner. To create a content block and assign it to a site-wide region:

1. In Business Manager, click App Launcher and then select **Merchant Tools > Your Site > Content > Content Blocks**.
2. Click **New** to create a content block, and specify a name for the content block.
3. Select the type of content to include and then click **Create**.
4. Set the content block properties, and then click **Apply**.
5. Click **Settings**, and then click **Add Site-Wide Region** to assign the content block to a site-wide region, such as a header, a mega menu, or an announcement banner. Based on the component type, you see which site-wide regions are available for assignment.
   The content block is now saved and assigned to a site-wide region. If you view the affected page in Page Designer, it shows the content block that you added to the site-wide region embedded in the page's component.

This example shows a content block for an announcement banner. It contains the **Add Site-Wide Region** button that provides the site-wide region locations where to place the content block.

![Content block contains the Set Site-Wide Region button that places it in a site-wide region](https://developer.salesforce.com/docs/media/sfnext/sfnext-pd-cblock-settings_annotated2.png '{"class": "image-md"}')

The example announcement banner is added to the header. After selecting a site-wide region of "Header – Announcement" for the content block, the announcement banner component is added in the header for all pages.

![The announcement banner component is now added in the header for all pages](https://developer.salesforce.com/docs/media/sfnext/sfnext-pd-cblock-banner-result2.png '{"class": "image-xl"}')

**See Also**

- [Salesforce Help: Page Designer Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_content_blocks.htm&type=5)
