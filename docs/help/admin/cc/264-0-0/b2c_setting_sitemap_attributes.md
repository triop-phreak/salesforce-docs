---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82fa53d840a22f854da2a96e07c65b91ed075f68306b7525cd97e32b747556be
title: Set Sitemap Attributes in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_setting_sitemap_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_setting_sitemap_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49ab9f3077aab3d3f049c6dedfcc5c870b0d6943f473f3de69bc71638181bc7a
description: B2C Commerce generates a sitemap that is compatible with the Sitemap Protocol 0.9 from Sitemaps.Org. Import sitemap attributes through a feed or add them manually in Business Manager. This page describes how to set them manually in the sitemap functionality. If the new sitemap feature is enabled on your instance, you can configure sitemap in the Sitemaps module.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Sitemap Attributes in B2C Commerce

B2C Commerce generates a sitemap that is compatible with the Sitemap Protocol 0.9 from Sitemaps.Org. Import sitemap attributes through a feed or add them manually in Business Manager. This page describes how to set them manually in the sitemap functionality. If the new sitemap feature is enabled on your instance, you can configure sitemap in the Sitemaps module.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The recommended method of creating sitemap attributes is through a feed.

For a B2C Commerce page to be included in the sitemap, set these attributes: `Included`, `Change Frequency`, and `Priority`.

Sitemap attribute values can be set manually.

1. To set product-specific values, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Products** | **product** . Select the General tab and scroll down to the Sitemap Attributes section.
2. To set content-specific values, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Content** | **Content Assets** | **content asset** . Select the General tab and scroll down to the Sitemap Attributes section.
3. To set category values, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Catalogs** | **catalog** | **category** . Select the Category Attributes tab and scroll down to the Sitemap Attributes section.
4. To set default values, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **SEO & Discoverability** | **Sitemaps**. Set the default value in the job that generates the site map.
5. To set folder-specific values, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Content** | **Libraries** | **library** | **folder** . Select the General tab and scroll down to the Sitemap Attributes section.
6. To set pipeline-specific values, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **SEO & Discoverability** | **Sitemaps** | **Pipelines**. Scroll down to the Pipeline section. All pipelines default to being excluded from the Sitemaps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Store URLs don’t use per-store sitemap attributes.

#### See Also

- [Generate Sitemaps in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_generating_sitemaps.htm&release=264.0.0&type=5 "Sitemaps are a standardized way to tell search engines about pages on your site that they can otherwise miss during their normal crawling process.")