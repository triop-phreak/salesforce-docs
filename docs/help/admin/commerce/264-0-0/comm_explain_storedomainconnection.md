---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1cd1009ddefbcfa2cc3e012766462bb02f0021754dfb89c70407432f7d80075
title: Connecting a B2B Store to a Third-Party Domain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_explain_storedomainconnection.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_explain_storedomainconnection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d88ae7ac607e0ff9d6366705e93ffd586f22d314e34c41f99529c32eb748fc6
description: If you’re using a third-party provider to manage your domain, you can connect your Salesforce store to the domain. When shoppers enter the domain URL, they are redirected to your store. By connecting your store, you can still use the third-party provider to manage and renew your domain. When you connect your store and domain, Salesforce sets up a content delivery network with Cloudflare.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Connecting a B2B Store to a Third-Party Domain

If you’re using a third-party provider to manage your domain, you can connect your Salesforce store to the domain. When shoppers enter the domain URL, they are redirected to your store. By connecting your store, you can still use the third-party provider to manage and renew your domain. When you connect your store and domain, Salesforce sets up a content delivery network with Cloudflare.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To connect your domain, in your store, go to **Settings** | **Domains** and enter your domain address. You’re then guided through the connection process. You also need to provide the DNS records to your domain registrar. After you update the DNS records, it can take between 2-24 hours for your store to connect with your domain. If you don’t yet own a domain, you can purchase one from the list of example registrars provided on the Domains page.

After your domain is connected, you can manage it on the **Setup** | **Domains** page.

![Store domain connection workflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_storedomainconnect.png)

#### See Also

- [Configure a Custom Domain and CDN](https://help.salesforce.com/s/articleView?id=commerce.comm_configure_cdn_and_custom_domains.htm&release=264.0.0&type=5 "For B2B stores created with the LWR template, if you prefer a branded URL or a URL without my.site.com, connect your store to a domain. Connecting the store to a domain automatically enables the Salesforce content delivery network (CDN) partner. You can use a single custom domain for multiple Commerce stores. A Salesforce admin typically configures the custom domain.")
- [Connect a B2B Store to Your Domain](https://help.salesforce.com/s/articleView?id=commerce.comm_storedomainconnect.htm&release=264.0.0&type=5 "Redirect shoppers to your Commerce store when they enter your domain URL. When you connect your store to a domain, your store has access to the Salesforce content delivery network (CDN), with Cloudflare as the CDN partner. If you don’t yet have a domain, you can choose one from the sample registrars or any other trusted registrar.")