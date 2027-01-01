---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9208c3894f439052396176ebdb731368d082505f40ef705833915b6363f5d65a
title: Deploy Asset Finance Management for Customers to Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_asset_fin_mgmt_for_cust_deploy_to_exp_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_asset_fin_mgmt_for_cust_deploy_to_exp_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf1d4d382cb0267766bee46062d4485285c5af35884a4d8f2c5de37601dd0efc
description: Make your Asset Finance Management for Customers agent available to customers directly on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience for your customers.
products:
  - Automotive
release: "264"
---
# Deploy Asset Finance Management for Customers to Experience Cloud Site

Make your Asset Finance Management for Customers agent available to customers directly on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience for your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127972e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127972e76 ">
              <p style="margin-bottom:0;">To create and edit a flow:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127972e76 ">Manage Flow permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127972e76 ">
              <p style="margin-bottom:0;">To customize an Experience Cloud site:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127972e76 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND View Setup and Configuration AND be an experience
                admin, publisher, or builder in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- [Enable Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&language=en_US&type=5).
- [Prepare Your Org for Asset Finance Management for Customers](https://help.salesforce.com/s/articleView?id=ind.auto_genai_asset_fin_mgmt_for_cust_setup_prep_org.htm&type=5&language=en_US)​.
- [Configure User Permissions for Asset Finance Management for Customers](https://help.salesforce.com/s/articleView?id=ind.auto_genai_asset_fin_mgmt_for_cust_perms.htm&type=5&language=en_US).
- [Create an Agent from an Agentforce Asset Finance Management for Customers Template](https://help.salesforce.com/s/articleView?id=ind.auto_genai_asset_fin_mgmt_for_cust_create_agent.htm&type=5&language=en_US).
- [Give Users Access to Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_prepare_users.htm&language=en_US&type=5).

1. [Create Routing Configurations for the queues](https://help.salesforce.com/s/articleView?id=service.service_presence_create_routing_configuration.htm&language=en_US&type=5).
2. [Create a Service Channel for Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.service_presence_create_service_channel.htm&language=en_US&type=5)
3. [Create a fallback queue](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&language=en_US&type=5) to receive any messaging sessions that the associated flow can’t route. Add Messaging Session as the supported object and the Routing Configuration that you created previously.
4. [Create an Omni-Channel flow](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_route_to.htm&language=en_US&type=5) that routes conversations to your agent. To route conversations for authenticated users, select the agent created by using the Asset Finance Management for Customers agent template.
5. [Create an Enhanced Chat channel and deployment](https://help.salesforce.com/s/articleView?id=service.miaw_quick_start.htm&language=en_US&type=5).
6. [Configure an Enhanced Web Chat Deployment in an Experience Builder site](https://help.salesforce.com/s/articleView?id=service.miaw_deployment_experience_builder.htm&language=en_US&type=5).