---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ab2f1b6cc3f497be9b6104437aa2047779a5c3e55ade8149833991ab1b88cad
title: Select Your Storefront
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/hybrid-auth-select-storefront.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/hybrid-auth-select-storefront.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6975c500b290357bcd01f4d218bbfeb692b0ccbd879b650cb8546958438ce5ed
products:
  - B2C Commerce
---
# Select Your Storefront

Choose the storefront architecture that matches your implementation. Each path has its own step-by-step setup guide. All paths share the [Shared Hybrid Auth Setup](https://developer.salesforce.com/docs/commerce/commerce-api/guides/hybrid-auth-shared-setup.md).

| Storefront type                                                         | Setup instructions                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Storefront Next** (with SFRA/SiteGenesis)                             | Run Storefront Next alongside SFRA/SiteGenesis. See [Use Storefront Next in a Hybrid Implementation](https://developer.salesforce.com/docs/commerce/sfnext/guides/sfnext-hybrid.md). Storefront Next also supports [Storefront Next Automated Setup](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/hybrid-auth-quick-start.md).                                                                                                                                                                                                                                                                                  |
| **PWA Kit** / Composable Storefront (with SFRA/SiteGenesis)             | Run PWA Kit alongside SFRA/SiteGenesis. Choose the guide that matches your project:<br>**New implementations (PWA Kit v3):** [Configure a Hybrid Storefront with Hybrid Auth (PWA Kit)](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/hybrid-auth.md). New customers must start on PWA Kit v3.<br>**Existing PWA Kit v2.x projects:** [Hybrid Auth Implementation with PWA Kit v2.x](https://developer.salesforce.com/docs/commerce/commerce-api/guides/hybrid-auth-pwa-kit-v2.md)—an upgrade path to v2.10.0 (SLAS Public Clients only) for projects not yet moving to v3. |
| **SFRA/SiteGenesis only** (no headless runtime)                         | Use Hybrid Auth on an existing SFRA or SiteGenesis storefront for SLAS benefits—such as longer sessions and federated login—without a headless runtime. This path is for existing SFRA/SiteGenesis customers only. For the setup steps, see [SFRA and SiteGenesis Hybrid Setup (Existing Customers)](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/hybrid-auth-manual-setup.md#sfrasitegenesis-proper--hybrid-auth-session-extension-and-slas-setup) in the Manual Setup guide.                                                                                         |
| **Custom headless** (self-built and self-hosted, with SFRA/SiteGenesis) | For transitional architectures where a custom headless storefront that you build and host yourself (not Storefront Next or PWA Kit) runs alongside SFRA/SiteGenesis. For the setup steps, see [Headless Storefront + SFRA Hybrid Setup](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/hybrid-auth-manual-setup.md#headless-storefronts--sfrasitegenesis) in the Manual Setup guide.                                                                                                                                                                                     |
