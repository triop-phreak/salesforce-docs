---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16d1779578b34cbd77c25ac3540bb8f67b85ed0c51214ae86403d8d593de9ca5
title: Manage Storefront Next Environments Preconfigured with eCDN
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_managed_runtime_ecdn.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_managed_runtime_ecdn.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b288c701cba0eb91895963c1ef098c88d57b589453b2b1bb9e8ae0c0593efb0
description: The Managed Runtime (MRT) environments that storefront setup or you create in Business Manager are preconfigured with the embedded content delivery network (eCDN). Native eCDN support for Storefront Next provides better performance and security, a default domain for your storefront, and eCDN security features. The default domain, *.my.cc.salesforce.com, is automatically mapped to the *.exp-delivery.com MRT domain, and you don't need to set up a proxy.
products:
  - Cross Cloud
release: "262"
---
# Manage Storefront Next Environments Preconfigured with eCDN

The Managed Runtime (MRT) environments that storefront setup or you create in Business Manager are preconfigured with the embedded content delivery network (eCDN). Native eCDN support for Storefront Next provides better performance and security, a default domain for your storefront, and eCDN security features. The default domain, \*.my.cc.salesforce.com, is automatically mapped to the \*.exp-delivery.com MRT domain, and you don't need to set up a proxy.

**Where:** This change applies to Storefront Next for B2C Commerce.

**When:** The Storefront Next release is on June 9, 2026. Business Manager features are part of the B2C Commerce 26.6 release.

**How:** To access storefront environments in Business Manager, from App Launcher, select **Administration** | **Sites** | **Storefronts**. Click your storefront and then an environment. To access eCDN settings from an environment, click **Manage in Embedded CDN Settings**.

#### See Also

- [_Storefront Next Guide_: Configure Routing Rules in Business Manager](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-mrt-routing-bm.html)