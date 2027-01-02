---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c65c0146f368ad24d11822fddf593bca0462082357dea4447a5b438fbcf7f22a
title: Configure Address Autocomplete for Your B2C Commerce PWA Kit Storefronts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/address-autocomplete.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/address-autocomplete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd0b26beccfe889214b6ded1828a8d6dc540cbab7d526eb013f4c5996184dc2b
products:
  - B2C Commerce
---
# Configure Address Autocomplete for Your B2C Commerce PWA Kit Storefronts

Address autocomplete streamlines checkout in your B2C Commerce Progressive Web App (PWA) Kit storefronts on First Party data centers. During checkout, shoppers can enter the first three characters of their shipping or billing address to instantly receive Google-powered recommendations. When a shopper selects an address from the list of recommendations, Google completes the remaining fields.

![Address autocomplete shipping and billing address](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/pwa_address_autocomplete.png '{"class": "image-xl"}')

On production instances, address autocomplete uses a Salesforce-provided platform API Key by default, so no additional API Key setup is required.

On non-production environments, such as on-demand sandboxes (ODS), development, and staging instances, you must set up and use your own API Key. Set up your own Google Cloud Platform (GCP) project and billing, and your own API Key for the Google Maps Platform. Then, input the API Key as a new `GOOGLE_CLOUD_API_KEY` environment variable in your Managed Runtime (MRT) project. See [Getting started with Google Maps Platform](https://developers.google.com/maps/get-started#create-project) and [Environment Variables](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/environment-variables.html). You can also configure a custom API Key on production instances if you don't want to use the Salesforce-provided platform API Key.

1. If your PWA Kit isn’t version 3.15 or later, [Upgrade to v3](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/upgrade-to-v3.html).
2. (Required only for production instances) To allow the Google API key to become available in your PWA Kit storefront, update the hostnames in your alias file.

   a. In Business Manager, click App Launcher, and then select **Merchant Tools** | **Site** | **SEO** | **Aliases**.

   b. Specify your hostnames in the alias file and save your changes.

   **important:** If you’ve already specified your hostnames in the alias file, save the file again for the Google API key to become available.

   See [Hostname Aliases](https://www.google.com/search?q=https://help.salesforce.com/s/articleView%3Fid%3Dcc.b2c_hostname_aliases.htm%26type%3D5), [Configure a Hostname Alias](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_hostname_alias.htm&type=5), and [Configure MRT Routing Rules in Business Manager](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/configure-mrt-routing-bm.html).

3. Add the `sfcc.shopper-configurations` security scope to the Shopper Configurations API for your PWA Kit SLAS client.

   The [Shopper Configuration](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-configurations?meta=Summary) API retrieves the configuration that PWA Kit uses to enable address autocomplete. See [Authorization for Shopper APIs](https://www.google.com/search?q=https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html%23slas-admin-ui-create-a-slas-client) and [Authorization Scopes Catalog](https://developer.salesforce.com/docs/commerce/commerce-api/guide/auth-z-scope-catalog.html).
