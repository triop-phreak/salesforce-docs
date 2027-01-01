---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba0804add4d89d2678b1d44c66928f74be1c0587ad10efc77657088a04c51872
title: Route My Domain Through Salesforce Edge Network
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_edge_network_route_my_domain.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_route_my_domain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b94096816382101d1b7a711d4d2ea85f4b71d0690b1afcabf079ca43a86e532
description: Route your My Domain through Salesforce Edge Network to improve security and user experience. Salesforce Edge Network is required to ensure a consistent experience for your users regardless of their location.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Route My Domain Through Salesforce Edge Network

Route your My Domain through Salesforce Edge Network to improve security and user experience. Salesforce Edge Network is required to ensure a consistent experience for your users regardless of their location.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128769e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128769e82 ">To edit My Domain settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128769e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Curious about how Salesforce Edge Network works? See [Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network.htm&release=264.0.0&type=5 "Enhance global access, performance, and security with Salesforce Edge Network. Users access your Salesforce data from all over the world, and Salesforce Edge Network delivers them a consistent experience regardless of their location.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Government Cloud is currently excluded from Salesforce Edge Network.

Salesforce requires you to route your My Domain URLs through Salesforce Edge Network. This routing applies to most provisioned and deployed domains for your org. See [Considerations for Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_considerations.htm&release=264.0.0&type=5 "Learn how to maintain access to your custom domain during the move to Salesforce Edge Network.") to review routing exceptions.

## Prerequisites

- Include the Salesforce IP address ranges for all regions in your allowlists. See [IP Addresses and Domains to Allow](https://help.salesforce.com/s/articleView?id=000384438&type=1&language=en_US) and [Hyperforce IPs to Allow - Sales, Service, Industries, and Tableau Clouds](https://help.salesforce.com/s/articleView?id=003876184&type=1&language=en_US).
- If you pin certificates, pin the intermediate certificate because Salesforce Edge Network uses data center-specific certificates. For more information, see [Certificates in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_policy_and_rotation.htm&type=5&language=en_US).
- To turn on global caching on a Visualforce page with Salesforce Edge Network in a Hyperforce org, use the [apex:page](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_compref_page.htm) cache attribute.
- Coordinate with your third-party service or CDN to update the target host name for your domain immediately after you move to Salesforce Edge Network. This update is required if a third-party service or CDN serves your Digital Experiences or Salesforce sites on a [custom domain](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt.htm&type=5&language=en_US). Otherwise, your custom domain stops working. Verify the correct host name in [Prerequisites for a Custom Domain That Uses a Third-Party Service or CDN](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_enable_https.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Wait 15 minutes after enabling Salesforce Edge Network before making any other setup changes that require provisioning. For example, a change to your My Domain name provisions new host names for your org.

## Enable Salesforce Edge Network

1. From Setup, find and select **My Domain**.
2. Under Routing and Policies, select **Edit**.
3. Select **Use Salesforce Edge Network**, and save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note After enablement, you have a 7-calendar-day rollback window if you encounter unexpected issues. After that window, log a case with Salesforce Support to discuss your options.

## Select a Routing Method

Under Routing and Policies, click **Edit**, and then select a routing method. Each routing method handles sandbox environments and custom domains differently. See [Considerations for Salesforce Edge Network.](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_considerations.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Most routing options are self-serve. However, contact Salesforce Customer Support to turn on Global Selective Routing for the first time. After your request is approved, you can switch between routing options on the My Domain Setup page.

- Global Routing - Direct requests to the Salesforce Edge Network location closest to the user. Select this option for the best performance and security. This option is the default.
- Regional Routing - Directs requests to Salesforce Edge Network locations only within the region where your org is located. For example, if your Salesforce instance is in Japan, all requests route through Salesforce Edge Network locations in Japan. When enabled, Regional routing applies to all My Domain hostnames for your org and all custom domains that use Salesforce Cloud.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)
    
    Important Although regional routing can help you meet data residency and regulatory requirements, this routing method can impact performance and disaster recovery.
- Global Selective routing (GSR) - Bypass specific network locations in the Middle East where your users face connectivity issues due to firewall blockages when accessing your Salesforce sites or Experience Cloud sites. Use this routing method to redirect traffic to the nearest reliable network node.

#### See Also

- [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&release=264.0.0&type=5 "Showcase your company’s brand with a customer-specific subdomain name in your Salesforce org URLs. With My Domain, you can include your company name in your URLs, for example, https://mycompany.my.salesforce.com. With these org-specific URLs, you can set up a custom login page, set a custom login policy, offer single sign-on, and allow users to log in with a social account. My Domain also allows you to work in multiple Salesforce orgs in the same browser at the same time.")
- [Understand Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_what_is.htm&release=264.0.0&type=5 "Salesforce Edge Network is a network technology that improves download times for users around the globe and provides security protection to Salesforce organizations. Users get a better network experience while remaining on the Salesforce trusted infrastructure, which protects, uses, and processes data appropriately and in accordance with the law.")
- [Considerations for Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_considerations.htm&release=264.0.0&type=5 "Learn how to maintain access to your custom domain during the move to Salesforce Edge Network.")
- [_Knowledge Article_: Adopt Salesforce Edge Network for Your Domain](https://help.salesforce.com/s/articleView?id=000395065&type=1&language=en_US)