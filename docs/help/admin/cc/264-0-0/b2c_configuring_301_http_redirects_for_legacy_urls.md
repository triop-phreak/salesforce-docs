---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad3aa937fd0a8db26905401eb05267cc517ea4c60740f395cc7a41fc94b1a9c1
title: Configure 301 HTTP Redirects for Legacy URLs in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_301_http_redirects_for_legacy_urls.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_301_http_redirects_for_legacy_urls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38adcaca8e334b96358b8521f27c53dcc9a9fad9b1c23def99b2348891f47fa9
description: 301 Redirects are used for permanent URL redirection, sending users to a different URL than the one they originally typed into their browser or selected from search engine results. The 301 redirect is considered a best practice for upgrading users from HTTP to HTTPS.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure 301 HTTP Redirects for Legacy URLs in B2C Commerce

301 Redirects are used for permanent URL redirection, sending users to a different URL than the one they originally typed into their browser or selected from search engine results. The 301 redirect is considered a best practice for upgrading users from HTTP to HTTPS.

It's SEO best practice to have a single preferred domain name that other URLs point to. For example, if a customer enters company.com directly into their browser, they can be taken to `www.company.com` via a permanent 301 redirect. The redirect is important because it helps make sure that you obtain an aggregated page rank and authority scores for all versions of your site URLs, thus boosting your organic search engine rankings.

1. Make sure that all B2C Commerce-generated URLs in the storefront use a single hostname, such as `www.company.com`. To achieve this, set the site's HTTP Hostname and HTTPS Hostname appropriately in the [Hostname Alias File](https://help.salesforce.com/s/articleView?id=cc.b2c_hostname_aliases.htm&release=264.0.0&type=5 "A hostname alias defines alternative names for an existing website URL. You must set up and register the DNS and domain names to use hostnames aliases in a B2C store. A hostname alias can map a human-readable hostname onto a more technical hostname. A hostname alias can also redirect one external, human-readable domain to another, such as www.mystore.com to www.yourstore.com."). Do this right at go-live; it can't be done earlier and shouldn't be done later.
2. Redirect from `company.com` to `www.company.com`.
    1. Create a custom pipeline to redirect URLs (one named, for example, `RedirectURL-Domain` or `RedirectSiteURL`). The SiteGenesis application includes a sample redirect pipeline named `RedirectURL`.
    2. Specify a static mapping between the legacy URL and the custom pipeline. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **SEO & Discoverability** | **Static Mappings**. The static mapping has this format:  `<legacy URL> [i] p,[<protocol>], [<host>], <pipeline>, [<locale>], [<parameter name>, <parameter value>]*`
    3. Default Page URL for Content Pages: If nothing is specified the default is `${pageURL||name}.` This uses the Page URL and content Name attributes to construct the default URL. To create a custom URL, supported content attributes are pageURL, pageTitle, ID and name. After Release 2.6.4, you no longer need to specify the hostname as a parameter to the pipeline. The pipeline can now read HTTP Hostname from the site configuration with fallback to the instance's hostname.
    4. To make sure the 301 redirect is in place, specify that the attribute `permanent` is set to true within the Internet Store Markup Language (ISML) tag (`isredirect`) used in the redirect pipeline template: `<isredirect location="${pdict.Location}" permanent="true">`. In the SiteGenesis application, this code is included in the `redirectpermanent` template.
3. Define your external search engine settings to support the redirect. For example, in Google Webmaster Tools, set the preferred domain to www.company.com. To make sure that Google sees you as the owner of both domains, follow one of their ownership verification methods.