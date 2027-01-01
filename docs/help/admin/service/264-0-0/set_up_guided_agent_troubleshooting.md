---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95e743dd002bc7caa3b426ee3dc8be2b5458e1c283fbf97c81d598328362ba1e
title: Set Up Guided Agent Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/set_up_guided_agent_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.set_up_guided_agent_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5357792a18bcfe10b883369a753f1458f5dc908eba290af374ffb0aee5cfe9f7
description: Establish the messaging infrastructure and the automated skills that the agent uses to interact with customers during proactive service.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set Up Guided Agent Troubleshooting

Establish the messaging infrastructure and the automated skills that the agent uses to interact with customers during proactive service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">LWR</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">Aura</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99782e95">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99782e95 ">To set up Omni-Channel Flow and Messaging:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99782e95 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99782e95 ">To set up Enhanced Chat v1:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99782e95 ">Customize Application AND Modify Metadata Through Metadata API Functions </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99782e95 ">To build and manage Service Agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99782e95 ">Manage Agentforce Service Agents AND Manage AI Agents OR Customize Application</td>

          </tr>
        </tbody>
      </table>

Make sure you have the Agentforce for Service or Einstein Platform add-on license.

Proactive Service offers two fulfillment methods to resolve customer issues: Unified Catalog (UC) and Guided Troubleshooting.

- Unified Catalog (UC): Provides a centralized repository of resources, such as knowledge articles and self-service tools, for customers to resolve issues independently.
- Guided Troubleshooting: Uses Agentforce and Messaging infrastructure to provide interactive, step-by-step assistance.

Choosing Guided Troubleshooting while creating a Proactive Service Scenario requires setting up the Agentforce and Messaging infrastructure. Enhanced Chat serves as the primary communication medium for this fulfillment type. Setting up this channel creates the digital environment for the Agentforce Service agent to start conversations based on service campaigns and customer signals.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note This feature currently supports only Enhanced Chat v1. Enhanced Chat v2 isn't compatible.

1. From Setup, in the Quick Find box, enter Messaging, and select **Messaging Settings**.
2. In the Channels section, select **New Channel**.
3. Select **Enhanced Chat** as the platform type and click **Next**.
4. Select **Add User Verification** to make sure agent actions run in the context of the authenticated user.
5. Save your changes.

- **[Create Custom Fields on Messaging Session](https://help.salesforce.com/s/articleView?id=service.create_custom_fields_on_messaging_session.htm&release=264.0.0&type=5)**  
    Add custom fields to the Messaging Session object to store context variables, such as the campaign ID, Service Campaign Member ID and agent prompt messages.
- **[Configure Agentforce Context Variables](https://help.salesforce.com/s/articleView?id=service.configure_agentforce_context_variables.htm&release=264.0.0&type=5)**  
    Map your custom fields as parameters in the Embedded Service Deployment to pass campaign data to the agent.
- **[Configure Omni-Channel Routing](https://help.salesforce.com/s/articleView?id=service.configure_omni_channel_routing.htm&release=264.0.0&type=5)**  
    Build an Omni-Flow to save pre-chat data to the Messaging Session and route proactive service requests to the Agentforce Service agent.
- **[Configure the Agentforce Welcome Message](https://help.salesforce.com/s/articleView?id=service.configure_the_agentforce_welcome_message.htm&release=264.0.0&type=5)**  
    Customize the welcome message that the Agentforce Service agent sends to customers during a proactive service interaction.
- **[Configure Experience Cloud Site Components for Fulfillment](https://help.salesforce.com/s/articleView?id=service.configure_experience_cloud_site_components_for_fulfillment.htm&release=264.0.0&type=5)**  
    Add the required components to your site to start the proactive service process when a customer opens a fulfillment URL.
- **[Build Agentforce Actions](https://help.salesforce.com/s/articleView?id=service.build_agentforce_actions.htm&release=264.0.0&type=5)**  
    Create flows or Apex actions that the Agentforce Service agent uses to resolve customer issues and update the fulfillment status of service campaigns.

#### See Also

- [Quickly Set Up Enhanced Chat v1 or v2 for Testing](https://help.salesforce.com/s/articleView?id=service.miaw_setup_stages.htm&language=en_US)