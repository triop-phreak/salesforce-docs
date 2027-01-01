---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02d08e0f4496f6654e5e7ca1e723bd6d270ea117782a5b2fa764b253aecd3162
title: Get Consistent Storefront Preview URLs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_26_1_preview_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_1_preview_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8979265919892111fa081a7ee3029e1ebcc54cff736d4f51b55f4c2f9a3a269
description: Storefront preview URLs from Business Manager are now reliable and reflect the live storefront experience. The preview URL is generated based on the vanity hostname defined as the SEO alias instead of using the generic hostname. This improved consistency also applies to previews generated from the list and detail pages for Product and Content in Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Get Consistent Storefront Preview URLs

Storefront preview URLs from Business Manager are now reliable and reflect the live storefront experience. The preview URL is generated based on the vanity hostname defined as the SEO alias instead of using the generic hostname. This improved consistency also applies to previews generated from the list and detail pages for Product and Content in Business Manager.

**Where:** This change applies to B2C Commerce.

**How:** In Business Manager, click App Launcher, and select **Merchant Tools** | **Site** | **SEO** | **Aliases** (1). If you add an HTTP/HTTPS hostname in Aliases, the preview shows that URL. If you don’t add an alias, the preview uses the first configured vanity host name. Business Manager generates these URLs based on standard URL rules, so they may differ for Composable development models.

To preview the storefront, select **Storefront** (2).

![Aliases and Preview Storefront URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/26_1/b2c_storefront_preview.png)

#### See Also

- [_Salesforce Help_: Hostname Aliases](https://help.salesforce.com/s/articleView?id=cc.b2c_hostname_aliases.htm&language=en_US)
- [_Salesforce Help_: Configure a Hostname Aliases](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_hostname_alias.htm&language=en_US)