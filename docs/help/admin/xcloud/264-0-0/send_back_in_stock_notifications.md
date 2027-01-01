---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a8c1d9ba44f4bf3fde3e1a0fc373941a61b5306ac6c610912f7652dcec2ed10
title: Send Back-in-Stock Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/send_back_in_stock_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 574eac5ae4daf61e0572efb490e4b1c8995686390e5a42cc925cf45f8aaa0b9e
description: Let shoppers register their interest in out-of-stock items. Send personalized messages when the item is available. Gain insights into the popularity of products.
products:
  - Cross Cloud
release: "264"
---
# Send Back-in-Stock Notifications

Let shoppers register their interest in out-of-stock items. Send personalized messages when the item is available. Gain insights into the popularity of products.

![Banner Image for Sending Back in Stock Notifications](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/z_solutionkits/images/send_back_in_stock_notifications_banner.png)

## Get Started

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:7.6923076923076925%">
          <col style="width:92.3076923076923%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:40px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/resources-global/_corporate/images/trail_icon.png" alt="Icon of an arrow that points left."></span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Take Trailhead modules related to this solution.</p>
              <ul>
                <li>
                  <a href="https://trailhead.salesforce.com/content/learn/modules/salesforce-solution-kits-quick-look" target="_blank">Salesforce Solution
                    Kits: Quick Look</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## This solution kit helps you:

- Let shoppers request back-in-stock notifications from the product details page.
- Send notifications when a requested item is back in stock or inform shoppers that an item hasn’t come back into stock within a defined period.
- Track notification requests and email engagement metrics, like open rate, CTR, and conversion rate.
- Minimize creation of duplicate contacts in Service Cloud and Marketing Cloud Engagement.
- Learn about customer interest in your products.
- Ensure sales and delight customers.

## Implementation Overview

Send back-in-stock notifications by using Marketing Cloud Connect and B2C CRM Sync to connect B2C Commerce (Commerce Cloud), Service Cloud, and Marketing Cloud Engagement. This Solution Kit includes Service Cloud for full visibility of the customer’s interest in out-of-stock products and to prevent duplicate contacts in Engagement. If you don’t have these requirements, you can send notification requests directly from Commerce Cloud to Engagement.

## Required Products

- B2C Commerce Enterprise [SFRA](https://github.com/SalesforceCommerceCloud/storefront-reference-architecture) or [SiteGenesis](https://github.com/SalesforceCommerceCloud/sitegenesis) as part of the SalesforceCommerceCloud GitHub organization (see [Access the GitHub Repositories](https://trailhead.salesforce.com/en/content/learn/modules/b2c-developer-resources-and-tools/b2c-developer-access-repositories))
- [Marketing Cloud Engagement Enterprise 2.0](https://help.salesforce.com/articleView?id=mktg.mc_es_enterprise_20_overview.htm&type=5&language=en_US)
- Journey Builder
- [Marketing Cloud Connect](https://help.salesforce.com/articleView?id=mc_co_marketing_cloud_connect.htm&type=5&language=en_US)
- [Service Cloud](https://www.salesforce.com/uk/editions-pricing/service-cloud/) Enterprise or Unlimited Edition, including the REST APIs

## Other Recommended Technology

- [Engagement reference implementation for B2C Commerce](https://github.com/SalesforceCommerceCloud/marketing-cloud-connector) as part of the SalesforceCommerceCloud GitHub organization (see [Access the GitHub Repositories](https://trailhead.salesforce.com/en/content/learn/modules/b2c-developer-resources-and-tools/b2c-developer-access-repositories)).
- Salesforce [B2C CRM Sync](https://github.com/SalesforceCommerceCloud/b2c-crm-sync), an enablement solution that focuses on multicloud use cases. This approach uses REST APIs and the declarative capabilities of the Salesforce platform. This solution works across B2C Commerce, Service Cloud, and Engagement by resolving and synchronizing customer profiles across these Salesforce products. [Learn more about the application overview and feature summary](https://github.com/SalesforceCommerceCloud/b2c-crm-sync#readme).

## Recommended Roles and Skills

- Marketing Cloud Engagement Certified Developer
- Service Cloud Certified Administrator
- B2C Commerce Certified Architect
- B2C Commerce Certified Developer (front end and back end)
- Business owners and UX from Commerce, Service, and Marketing teams to define requirements

## Implementation Considerations

Shoppers can change their mind about purchasing your product if stock doesn’t come in or the back-in-stock notification takes too long to arrive. To mitigate this situation, create a strategy to offer alternative products on your out-of-stock product detail page using [B2C Commerce Einstein product recommendations](https://trailhead.salesforce.com/en/content/learn/modules/cc-einstein-plan-and-implement/cc-einstein-implementation-basics). [Make sure your catalog feed](https://documentation.b2c.commercecloud.salesforce.com/DOC1/index.jsp?topic=%2Fcom.demandware.dochelp%2Fcontent%2Fb2c_commerce%2Ftopics%2Frecommendations%2Fb2c_configure_einstein_deployment.html) includes out-of-stock products to generate recommendations on an out of stock Product Detail page.

Maintain good quality data about future inventory so that you aren’t offering a notification for something that is discontinued. You not only defer the sale, you also set an expectation with your potential customer that you can't deliver on. You can also include notifications only for continuity and not seasonal lines.

Ensure that you have the decision criteria available to B2C Commerce only for the products that you expect to be replenished. It doesn't have to be perfect. Plans change, but if you know that forecasting online inventory is a challenge for your business, don’t use back-in-stock notifications.

You can start with a proof of concept before investing in the full Customer 360 approach discussed in this Solution Kit. Many B2C Commerce customers have built an end-to-end back-in-stock notification solution in B2C Commerce using custom objects and B2C Commerce emails. This approach doesn’t give you the level of tracking, creativity, and Customer 360 visibility of a multicloud solution. However, it gives you an idea of how effective back-in-stock notifications are.

## Implement This Solution

- **[Back-in-Stock Notification Workflow](https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications_workflow.htm&release=264.0.0&type=5)**  
    Learn how data flows through the configurations when you send back-in-stock notifications.
- **[Back-in-Stock Design Considerations](https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications_design_considerations.htm&release=264.0.0&type=5)**  
    Keep these design considerations in mind when you send back-in-stock notifications.
- **[Integration Reference Implementations for Back-in-Stock Notifications](https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications_integration_reference_implementation.htm&release=264.0.0&type=5)**  
    Integration reference implementations are developer enablement frameworks that accelerate cross-cloud integration by providing code, configuration, and implementation patterns.
- **[Configuring Back-in-Stock Notifications](https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications_configurations.htm&release=264.0.0&type=5)**  
    Use these configurations to send back-in-stock notifications.

#### See Also

- [Trailhead: Salesforce Solution Kits: Quick Look](https://trailhead.salesforce.com/content/learn/modules/salesforce-solution-kits-quick-look)