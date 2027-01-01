---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0aa1ad5acd2534a0ef1e1ae9a4ec25b771a0118c519954c2fe0e6bd63d53463
title: Assign Variation Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_assign_variation_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_assign_variation_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3880090d994c4a422e2dc91faa9b30fa8a9086518299ea374f3a2cc47955e02
description: Assign attributes to B2C Commerce base product, groups, or products.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Assign Variation Attributes

Assign attributes to B2C Commerce base product, groups, or products.

Here's how to create two base products that share variation values and one with unique variation values:

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site Development** | **System Objects Types** | **Product**, make sure that there’s a color attribute definition for the product system object and create it if necessary.
2. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Products and Catalogs** | **Variation Attributes** | **Catalog**, create a variation attribute that uses the color attribute definition and at lease one color value.
3. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Products and Catalogs** | **Products**, select a Base Product. Select the **Variations** tab and click **Lock**.
4. In the Variation Attributes section, click the ellipsis (...). Select the shared attribute you created and click **Apply**.
5. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Products and Catalogs** | **Products** select a Base Product. Select the **Variations** tab. The product must be a different variation product from the one you previously edited.
6. In the Variation Attributes section, click the ellipsis (...). Select the shared attribute you created and click **Apply**.
7. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Products and Catalogs** | **Products**, select a Base Product. Select the **Variations** tab and click **Lock**. The product must be a different variation product from the one you previously edited.
8. Click **New**.
9. On the New Local Variation Attribute page, add a local variation attribute and click **Apply**.

The first two base products you edited now have the same color variations, and the last base product has different color variations.