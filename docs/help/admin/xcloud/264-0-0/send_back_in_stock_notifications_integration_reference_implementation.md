---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1695e0791df4fa23ef161ed198c63eaea99496812c34a4ea66d57f885e04b186
title: Integration Reference Implementations for Back-in-Stock Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/send_back_in_stock_notifications_integration_reference_implementation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications_integration_reference_implementation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8db9ded4c3fbb903f3b0939f83ea70c332be64f2affc08a6753f860bb9455bbd
description: Integration reference implementations are developer enablement frameworks that accelerate cross-cloud integration by providing code, configuration, and implementation patterns.
products:
  - Cross Cloud
release: "264"
---
# Integration Reference Implementations for Back-in-Stock Notifications

Integration reference implementations are developer enablement frameworks that accelerate cross-cloud integration by providing code, configuration, and implementation patterns.

## B2C CRM Sync

Salesforce [B2C CRM Sync](https://github.com/SalesforceCommerceCloud/b2c-crm-sync) is an enablement solution that focuses on multicloud use cases. This approach uses REST APIs and the declarative capabilities of the Salesforce platform. This solution works across B2C Commerce, Service Cloud, and Marketing Cloud Engagement by resolving and synchronizing customer profiles across these Salesforce products. [Learn more about the application overview and feature summary](https://github.com/SalesforceCommerceCloud/b2c-crm-sync#readme).

## Engagement Reference Implementation for B2C Commerce

After you sign in to GitHub, the [Engagement reference implementation](https://github.com/SalesforceCommerceCloud/marketing-cloud-connector) for B2C Commerce facilitates the platform customizations necessary to integrate Commerce Cloud and Engagement.

Before implementing, consider conducting an environmental audit with an Engagement account executive to confirm that you meet the prerequisites for the use case.

Before implementing the configurations, sign in to GitHub, and set up the Engagement reference implementation using the [GitHub repository wiki instructions](https://github.com/SalesforceCommerceCloud/marketing-cloud-connector#salesforce-b2c-commerce-to-marketing-cloud-connector). If you’re a Commerce Cloud customer or partner without access to the GitHub repository, get Unified Authentication to enable access.

General Information About Reference Implementations

- Reference implementations support a core set of use cases that you can extend to support other customer-driven use cases.
- Reference implementations require customization and configuration in Engagement and B2C Commerce Cloud. The Commerce Cloud storefront requires customization as part of the integration.
- Implementation and validation require operational and administrative experience with Engagement.
- Plan your implementation as you would any other B2C Commerce Cloud feature by collecting requirements, capturing work tasks, and making task estimates.

What You Can Do with This Reference Implementation

- Accelerate integration time to market for Commerce Cloud and Engagement.
- Simplify and centralize email authoring and content management.
- Improve marketing agility, efficiency, and campaign performance.
- Personalize engagement based on past purchases and shopper interactions.
- Capture revenue from cart, search, or browse abandonments by implementing storefront behavior monitoring and behavioral email delivery.
- Connect Commerce Cloud and Marketing Cloud Engagement using existing REST APIs exposed by Commerce and Engagement.
- Enable one-way sharing of customer, catalog, and order data from B2C Commerce Cloud to Engagement using the Connector’s data feed framework.
- Trigger transactional email sends from Commerce Cloud that Engagement delivers.

## Related Content

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:7.6923076923076925%">
          <col style="width:92.3076923076923%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:40px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/resources-global/_corporate/images/back_icon.png" alt="Icon of an arrow that points right."></span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Review earlier steps in this solution.</p>
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications_workflow.htm&amp;release=264.0.0&amp;type=5" title="Learn how data flows through the configurations when you send back-in-stock notifications.">Back-in-Stock Notification Workflow</a></li>
                <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications_design_considerations.htm&amp;release=264.0.0&amp;type=5" title="Keep these design considerations in mind when you send back-in-stock notifications.">Back-in-Stock Design Considerations</a></li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:40px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/resources-global/_corporate/images/next_icon.png" alt="Icon of an arrow that points right."></span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Take the next step in this implementation.</p>
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications_configurations.htm&amp;release=264.0.0&amp;type=5" title="Use these configurations to send back-in-stock notifications.">Configuring Back-in-Stock Notifications</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>