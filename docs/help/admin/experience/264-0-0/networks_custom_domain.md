---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abf22a96741650a075a3c96bc08c706850e1db6e6d30ce26e576b91191da4f9f
title: Configure a Custom Domain for Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_custom_domain.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_custom_domain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbf1b4cb07af8ca84dd2d6e0199e8aed6a9e0791173a00bfeac37b42dfe69b2a
description: To provide a branded experience for users who access your external-facing Salesforce content, serve your Experience Cloud sites on a domain that you own. With a custom domain, your users access your external-facing Experience Cloud site and its functionality through your branded URL, such as https://www.example.com. Also, with the many-to-many relationship between sites and custom domains, you can serve your external-facing content to meet your branding needs. For example, you can serve content from multiple Experience Cloud sites on one parent website, or serve multiple sites on one domain through custom paths. Because you can serve multiple sites on one domain, custom domains simplify the management of your domains and your corresponding network allowlists. And even if your Salesforce-hosted site URL changes due to a My Domain change, your custom domain remains constant, reducing the number of updates required.
products:
  - Experiences
release: "264"
---
# Configure a Custom Domain for Your Experience Cloud Site

To provide a branded experience for users who access your external-facing Salesforce content, serve your Experience Cloud sites on a domain that you own. With a custom domain, your users access your external-facing Experience Cloud site and its functionality through your branded URL, such as https://www.example.com. Also, with the many-to-many relationship between sites and custom domains, you can serve your external-facing content to meet your branding needs. For example, you can serve content from multiple Experience Cloud sites on one parent website, or serve multiple sites on one domain through custom paths. Because you can serve multiple sites on one domain, custom domains simplify the management of your domains and your corresponding network allowlists. And even if your Salesforce-hosted site URL changes due to a My Domain change, your custom domain remains constant, reducing the number of updates required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available with Marketing Cloud Account Engagement (Pardot) in <strong>Professional</strong> Edition.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

You can set up a custom domain to serve your sites at any time. When you set up a custom domain as you build your Experience Cloud sites, your visitors use your branded custom domain from the start. This approach can improve your SEO and eliminate future effort to update hard-coded links and change user behavior.

To learn more and set up a custom domain, see [Custom Domains](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt.htm&type=5&language=en_US).

If you serve your site content on a custom domain, we also highly recommend that you use a content delivery network (CDN) to optimize your content and site performance. For more information, see [Content Delivery Networks (CDNs) and Salesforce](https://help.salesforce.com/s/articleView?id=platform.community_builder_cdn_overview.htm&type=5&language=en_US) . If you set up a custom domain in a Professional Edition org with Marketing Cloud Account Engagement (Pardot), that domain must use the Salesforce CDN.

#### See Also

- [Experience Cloud](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&release=264.0.0&type=5 "Salesforce Experience Cloud lets you create branded digital experiences to share information and collaborate with people who are key to your business processes, such as customers, partners, or employees. Whether you call it a portal, help forum, support community, or something else, an Experience Cloud site is a great place to connect with the important folks in your life.")