---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 268f2f78c1904d6be31274fbb691ab5a870fe3579c459788779b50a2b1005560
title: Which Performance Tools Do I Need Based on My Experience Cloud Site?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_site_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_site_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d668c82bcb8fd4b86234c12aab23d6147fa346d23a164db4a6bebf55af916130
description: With Experience Cloud, you can build a wide range of business-to-consumer (B2C) and business-to-business (B2B) applications that have different performance and scale considerations and optimizations. This section outlines common scenarios, likely performance issues, and the best tools to optimize performance.
products:
  - Experiences
release: "264"
---
# Which Performance Tools Do I Need Based on My Experience Cloud Site?

With Experience Cloud, you can build a wide range of business-to-consumer (B2C) and business-to-business (B2B) applications that have different performance and scale considerations and optimizations. This section outlines common scenarios, likely performance issues, and the best tools to optimize performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR and Aura sites</a></td></tr></tbody></table>

## Sites with a High Volume of Unauthenticated (Guest) User Traffic

B2C sites have a high volume of guest user traffic, such as in help centers and community forums. Visitors are more likely to view content than create it. Such sites rapidly serve content to a large volume of users routinely and during traffic spikes. These tools help with high volume guest user traffic.

- [Customer Community License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US)
- [Serve Your Experience Cloud Site with the Salesforce Content Delivery Network (CDN)](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_salesforce_cdn.htm&type=5&language=en_US)
- [Lightning Web Runtime (LWR) Application](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-intro.html)
- [Progressive Rendering](https://help.salesforce.com/s/articleView?id=experience.community_builder_prioritization_overview.htm&release=264.0.0&type=5 "Progressive Rendering prioritizes the display order of your page components. With proper planning and testing, it can improve display time performance and polish your site’s experience to better engage customers.")
- [Page Optimizer](https://help.salesforce.com/s/articleView?id=experience.community_builder_page_optimizer.htm&release=264.0.0&type=5 "The Salesforce Page Optimizer analyzes your site and identifies issues that impact performance. Use the information to refine your design and improve site performance for your members. The Page Optimizer is a free plug-in available from the Chrome Web Store. Download and install the plug-in as you would any Chrome extension.")
- [Apex Caching on the Salesforce CDN](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_perf_apex_caching.htm&type=5&language=en_US)

## Sites with a High Volume of Authenticated (Logged-In) Traffic

Customer portals are an example of a B2C site that serves a high volume of authenticated (logged-in) traffic, such as registered customers or members. Users are more likely to view content than create it. Customer portals support high volume user logins and allow customers to self-register. We recommend these tools.

- [Customer Community License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US)
- [Serve Your Experience Cloud Site with the Salesforce Content Delivery Network (CDN)](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_salesforce_cdn.htm&type=5&language=en_US)
- [Lightning Web Runtime (LWR) Application](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-intro.html)
- [High-Volume Self-Registration Using Micro-Batching](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_high_volume_self_reg_apex.htm&release=264.0.0&type=5 "Your Experience Cloud site can handle twice as many self-registration requests at a time when they’re collected into batches and processed asynchronously rather than one at a time. The accounts and contacts created are owned and managed by the community administrator. After a batch is processed successfully, users receive an email with their login instructions. Batch processing self-registration requests improves performance and keeps your site moving during heavy traffic spikes. Minimal coding is required when you use the Apex controller that manages your self-registration flow.")
- [Progressive Rendering](https://help.salesforce.com/s/articleView?id=experience.community_builder_prioritization_overview.htm&release=264.0.0&type=5 "Progressive Rendering prioritizes the display order of your page components. With proper planning and testing, it can improve display time performance and polish your site’s experience to better engage customers.")
- [Page Optimizer](https://help.salesforce.com/s/articleView?id=experience.community_builder_page_optimizer.htm&release=264.0.0&type=5 "The Salesforce Page Optimizer analyzes your site and identifies issues that impact performance. Use the information to refine your design and improve site performance for your members. The Page Optimizer is a free plug-in available from the Chrome Web Store. Download and install the plug-in as you would any Chrome extension.")
- [Login & Identity features](https://help.salesforce.com/s/articleView?id=xcloud.identity_overview.htm&type=5&language=en_US)
- [Apex Caching on the Salesforce CDN](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_perf_apex_caching.htm&type=5&language=en_US)

## Sites with High Transaction Loads and Business Flows

Sites with high transaction loads often include landing pages, business flows, and users who create CRM object records. Examples are marketing sites that collect leads, vaccine scheduling sites, and loan application sites. We recommend these tools for high volume transaction sites.

- [Customer Community or Customer Community Plus License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US)
- [Serve Your Experience Cloud Site with the Salesforce Content Delivery Network (CDN)](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_salesforce_cdn.htm&type=5&language=en_US)
- [Account Role Optimization (ARO)](https://help.salesforce.com/s/articleView?id=platform.networks_partners_optimize_roles.htm&type=5&language=en_US)
- [High-Volume Self-Registration Using Micro-Batching](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_high_volume_self_reg_apex.htm&release=264.0.0&type=5 "Your Experience Cloud site can handle twice as many self-registration requests at a time when they’re collected into batches and processed asynchronously rather than one at a time. The accounts and contacts created are owned and managed by the community administrator. After a batch is processed successfully, users receive an email with their login instructions. Batch processing self-registration requests improves performance and keeps your site moving during heavy traffic spikes. Minimal coding is required when you use the Apex controller that manages your self-registration flow.")
- [High-Volume Record Creation Using Micro-Batching](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_high_volume_record_creation_builder.htm&release=264.0.0&type=5 "Use the Create Record Form, Contact Support Form, or Lead Form (LWC) components to create cases, leads, and custom objects more efficiently. When records are collected into batches and processed asynchronously, your site can process more records at a time. Batch processing improves performance and keeps your site moving during traffic spikes.")

## Sites with a High Volume of Users and Roles

Large-scale B2B sites require high user volume, extensive use of roles, and high-level access to CRM objects and more advanced data sharing. Data sharing and access can influence performance and scale. Examples of large-scale portals are channel sales applications and partner sites. We recommend these tools for large-scale B2B sites.

- [Customer Community Plus or Partner Community License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US)
- [Serve Your Experience Cloud Site with the Salesforce Content Delivery Network (CDN)](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_salesforce_cdn.htm&type=5&language=en_US)
- [Account Role Optimization (ARO)](https://help.salesforce.com/s/articleView?id=platform.networks_partners_optimize_roles.htm&type=5&language=en_US)

## Sites Combining Experience Cloud with Other Products

Commerce storefronts and Industry solutions are built by using Experience Cloud in combination with other Salesforce products. For example, an online storefront uses Commerce Cloud checkout, cart, product search services, and more. During large sales events, commerce sites typically handle higher than usual traffic volume, so it’s important to know the limits of all the features enabled for the site.

Similarly, Experience Cloud implementations are often combined with managed packages from Salesforce ISV providers.

It’s important to understand the performance and scale capabilities of both the additional Salesforce features you’re enabling and the ISV capabilities you’re using. Test your site for performance and scale during development and before launch to make sure the combination of Experience Cloud and additional features provides the performance required for your site.