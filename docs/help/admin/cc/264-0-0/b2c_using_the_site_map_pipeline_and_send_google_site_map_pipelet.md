---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68a37d60ca58b9389b48b0bdccc61ef3684b69a2c3ff8364ce7d19d37679c840
title: SiteMap Pipeline and SendGoogleSiteMap Pipelet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_using_the_site_map_pipeline_and_send_google_site_map_pipelet.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_site_map_pipeline_and_send_google_site_map_pipelet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e48ae6395bf8074e87bf87dc7ad240388ccc6c1911898ddba0da37c211c6787d
description: The B2C Commerce Reference Application contains the pipeline SiteMap, which uses the pipelet SendGoogleSiteMap. This exposes the sitemap_index.xml file to any crawler that requests it.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# SiteMap Pipeline and SendGoogleSiteMap Pipelet

The B2C Commerce Reference Application contains the pipeline SiteMap, which uses the pipelet SendGoogleSiteMap. This exposes the sitemap\_index.xml file to any crawler that requests it.

For example, when Google requests the sitemap, based on where you indicated its location when you registered it, the pipeline intercepts the request and returns the sitemap you’ve placed in the correct place in your cartridge.

For example, if you’ve registered your sitemap at

```
http://localhost/on/demandware.store/Sites-YourShopHere-Site/default/SiteMap-Google
```

Or

```
http://localhost/sitemap_index.html
```

Then the pipeline intercepts requests to these URLs and returns the sitemap in the output stream.

The SiteMap pipeline is contained in the storefront cartridge. Include this pipeline in your application to similarly expose your sitemap\_index.xml file to search engines.

To set your current domain, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **SEO & Discoverability** | **Aliases** to use the SendGoogleSiteMap pipelet.

## Related Links

[Assigning a Hostname Alias](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_hostname_alias.htm&release=264.0.0&type=5 "A hostname alias is required to create short, meaningful URLs for external search engines to index. Assign at least one hostname alias that is the current hostname on which the B2C Commerce instance is running.")