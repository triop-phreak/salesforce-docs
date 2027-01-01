---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eed0741c58582e1c17db0015ffa23f7870d2b6eb4a8a620a091529b6f276fe4
title: Considerations for Salesforce Edge Network
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_edge_network_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf437e8f755bb2a977bcd915b306d000ee4089933c0d6a23f67a0cbf44044f98
description: Learn how to maintain access to your custom domain during the move to Salesforce Edge Network.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Considerations for Salesforce Edge Network

Learn how to maintain access to your custom domain during the move to Salesforce Edge Network.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

## Understand the Exceptions in URL Routing

When your org adopts Salesforce Salesforce Edge Network, your My Domain URLs are routed through it. However, review these exceptions.

- URLs that contain your Salesforce instance name.
- URLs associated with custom domains, such as https://www.example.com, that serve your org’s Salesforce sites or Experience Cloud sites and don’t use the HTTPS option: Serve the domain with your HTTPS certificate on Salesforce servers.
- Salesforce sites and Experience Cloud sites with domains ending in .force.com.
- URLs associated with Customer 360 Data Manager that end with .admin.salesforce-hub.com and .my.salesforce-hub.com.
- URLs associated with Live Agent Chat that end with .my.salesforcescrt.com.
- URLs associated with untrusted content domains.
- URLs associated with orgs in Government Isolated Architecture (GIA) data centers.

## Route Custom Domains Through Salesforce Edge Network

All your custom domains that serve your Experience Cloud, Digital Experiences, or Salesforce sites, such as https://www.example.com, can route through the Salesforce Edge Network. Review what’s needed to maintain domain availability based on your domain configuration option.

- With the **Serve the domain with your HTTPS certificate on Salesforce servers** option, Salesforce automatically manages HTTPS delivery and routing for your domain by using Salesforce Edge Network. To determine whether your qualifying custom domain uses Salesforce Edge Network, inspect the domain’s HTTP response headers or resolve the domain name to look for references to `edge`.
- With the **Use a third-party service or CDN to serve the domain** option, the routing path uses a third-party CDN. Work with your third-party provider to update the target host name. If you don’t update the target host name, your domain doesn’t get the always-on threat protection provided by Salesforce Edge Network. Third-party services use a target hostname to point your domain to your org. To find the target host name for your custom domain, from Setup, in the Quick Find box, enter `My Domain`, and then select **My Domain**. Select the custom domain. On the Domain Detail page, review the Target Hostname.Work with your third-party provider to update the target host name. If you don’t update the target host name, your domain doesn’t get the always-on threat protection provided by Salesforce Edge Network.

## Routing Considerations for Sandboxes

Review how sandbox refreshes and environment inheritance affect your Salesforce Edge Network routing configurations.

- Because the org ID changes, a sandbox refresh disables Regional routing. If your production org uses Regional routing, re-enable it from the My Domain Setup page after every refresh. To know more about Regional Routing, see [Route My Domain Through Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_route_my_domain.htm&type=5&language=en_US).
- If Global Selective Routing is required for custom domains, enable it in the production org before creating or refreshing associated sandboxes. Sandboxes inherit the production org’s routing settings for custom domains. To know more about Global Selective Routing, see [Route My Domain Through Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_route_my_domain.htm&type=5&language=en_US).

#### See Also

- [My Domain URL Formats](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_app_url_changes.htm&release=264.0.0&type=5 "Your My Domain name is a subdomain used in login URL and application URLs across your Salesforce org, including sites and Visualforce pages. Understand what determines your org’s URL formats and the structure of those formats.")
- [Custom Domains](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt.htm&type=5&language=en_US)
- [Route My Domain Through Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_route_my_domain.htm&release=264.0.0&type=5 "Route your My Domain through Salesforce Edge Network to improve security and user experience. Salesforce Edge Network is required to ensure a consistent experience for your users regardless of their location.")
- [Understand Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_what_is.htm&release=264.0.0&type=5 "Salesforce Edge Network is a network technology that improves download times for users around the globe and provides security protection to Salesforce organizations. Users get a better network experience while remaining on the Salesforce trusted infrastructure, which protects, uses, and processes data appropriately and in accordance with the law.")