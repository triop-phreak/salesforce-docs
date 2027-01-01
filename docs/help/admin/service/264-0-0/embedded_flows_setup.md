---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5c5c3f09f9fdd68918a16675e4acd2eb9c398d4c9ee5dd82246de11f1077d6d
title: Add an Embedded Flow to Automate a Task
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/embedded_flows_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.embedded_flows_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dc9141d926592f17fdb8ad75ab81a2f88b0adbdedab629c5a60026a6ff0f0e9
description: Use an embedded screen flow to help customers or users complete simple, automated tasks. An embedded flow is also guest-user friendly because users don’t need to log in to access the flow.
products:
  - Service Cloud
release: "264"
---
# Add an Embedded Flow to Automate a Task

Use an embedded screen flow to help customers or users complete simple, automated tasks. An embedded flow is also guest-user friendly because users don’t need to log in to access the flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37643e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37643e58 ">To set up embedded flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37643e58 ">Customize Application AND Modify Metadata</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37643e58 ">To create, update, or delete deployments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37643e58 ">Customize Application AND Modify Metadata</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important Legacy Embedded Flows is also scheduled for [retirement](https://help.salesforce.com/s/articleView?id=002521427&type=1&language=en_US) on June 17, 2025. You can continue using this product until then. After the retirement, use an Experience Cloud site to create and embed preexisting flows.

Before you begin, create a flow using Flow Builder. Then add it to an Embedded Service deployment.

Embedded Service supports only flows of the Screen Flow type. Users don’t need to log in to access an embedded flow.

1. From Setup, in the Quick Find box, enter Embedded Service, and then select **Embedded Service Deployments**.
2. Click **New Deployment**.
3. Select **Embedded Flow** as your conversation type, and click **Next**.
    
    ![A screenshot for a new deployment with the Embedded Flow type selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/support_legacy/images/chat/embedded_flow_type.png)
4. On the New Embedded Service deployment panel, in the Embedded Service Deployment Name field enter your flow name.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_tip.png)
    
    Tip The deployment is shown in a list on the Embedded Service page. If you have several deployments, use a descriptive name so it’s easy to distinguish each one.
5. The API Name field is automatically populated.
6. Under Site Endpoint, select the site you want to use and save it.
7. In Embedded Service Deployment Settings, click **Start** next to the Flow Settings.
8. Under Flow Name, select the flow you want to use in your Embedded Service deployment and save it.
9. In Additional branding, edit image dimensions and labels, and click **Finish**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_example.png)

Example

- An insurance company can create an embedded screen flow so that policyholders can search for in-network medical providers without logging in.
- An online retailer can create an embedded screen flow to streamline how new customers create accounts.

To use a different flow in this Embedded Service deployment or to add custom labels, click **Edit** next to Flow Settings.

#### See Also

- [Create an Embedded Service Deployment](https://help.salesforce.com/s/articleView?id=service.snapins_create_deployment.htm&release=264.0.0&type=5 "Create an Embedded Service deployment for each embedded chat window that you’re using.")
- [Flow Builder Tour](https://help.salesforce.com/s/articleView?id=platform.flow_builder.htm&type=5&language=en_US)
- [Flow Types](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&type=5&language=en_US)