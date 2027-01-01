---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc205605f39193edc50612a2430776b58fceca7240358dc6d2c6a58a9176a6f4
title: Site Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_experiences_perf.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_perf.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e4c92fad7f99127b54ce3fafc73d5a7ad124dbf9c3004c33a1a8ed1ea429947
description: Reduce the risk of downtime for custom domains that are served by a third party. For Visualforce sites, leave an empty value in the Site Favorite icon field and show your site visitors a cleaner browser tab. In 2026, Salesforce begins to migrate enhanced and custom domains that use the Salesforce Content Delivery Network to the Cloudflare CDN.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Site Performance

Reduce the risk of downtime for custom domains that are served by a third party. For Visualforce sites, leave an empty value in the Site Favorite icon field and show your site visitors a cleaner browser tab. In 2026, Salesforce begins to migrate enhanced and custom domains that use the Salesforce Content Delivery Network to the Cloudflare CDN.

- **[Simplify Custom Domain Management with a Stable Target Host Name](https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_target_host_name_update.htm&release=260&type=5)**  
    If a third party serves your custom domain and your org uses Salesforce Edge Network, reduce your effort and the risk of downtime during Salesforce maintenance. Work with your third-party provider to update the domain’s target host name to your org’s My Domain login URL, which continues to work when your Salesforce instance changes. The current target host name works until your instance name or Hyperforce cell changes. We recommend that you update the target host name before your next org migration.
- **[Visualforce Sites Display Only the Specified Favicon](https://help.salesforce.com/s/articleView?id=release-notes.rn_experience_cloud_visualforce_favicon.htm&release=260&type=5)**  
    Visualforce sites now support an empty value in the Site Favorite Icon field. The small icon appears in browser tabs, bookmarks, and search results for your site. Previously, when no icon was specified, users could see the Salesforce logo.
- **[Salesforce Migrates Enhanced and Custom Domains Serving Digital Experiences to Cloudflare CDN](https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_cloudflare_cdn.htm&release=260&type=5)**  
    Beginning in 2026, Salesforce is migrating all enhanced and custom domains serving Digital Experiences that use the Salesforce Content Delivery Network (CDN) from Akamai to Cloudflare. Starting with the Spring ’26 release, all enhanced and custom domains that use the Salesforce CDN service are created using the Cloudflare CDN as the default service provider. You can manually migrate custom domains to the Cloudflare CDN ahead of the Salesforce-initiated migration.
- **[Finish Updating Your Legacy Force.com Site URLs](https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_update_forcedotcom_urls.htm&release=260&type=5)**  
    To ensure continued access to your sites, update references to your old site URLs that end in force.com. Redirections from those site URLs stop working in this release. Look for references to those URLs in Salesforce, such as in knowledge articles, and outside Salesforce, such as integrations and links in your marketing materials.