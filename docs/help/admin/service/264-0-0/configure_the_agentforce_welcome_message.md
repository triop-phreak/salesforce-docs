---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c15e90b363c2ce9de978716b572132bbcce06f0c4e59aa5f372f534909c626e9
title: Configure the Agentforce Welcome Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/configure_the_agentforce_welcome_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.configure_the_agentforce_welcome_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08ba75fdfc1caf04696068a34b4307ff91f6155dc73d6da7e253eba6b2f5b8f5
description: Customize the welcome message that the Agentforce Service agent sends to customers during a proactive service interaction.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Configure the Agentforce Welcome Message

Customize the welcome message that the Agentforce Service agent sends to customers during a proactive service interaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">LWR</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">Aura</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr></tbody></table>

- Make sure you’ve the Agentforce for Service or Einstein Platform add-on license.
- Make sure you’ve the ProactiveServicePlatformAccess and ProactiveServicePSL licenses provisioned.
- Make sure you’ve the ProactiveServicePlatformAccess and ProactiveServicePSL licenses provisioned.
- Make sure you’ve created the serviceAgentPrompt custom field on the Messaging Session object.
- Make sure you’ve mapped the serviceAgentPrompt variable in your Embedded Service Deployment.

You can make the welcome message dynamic by using context variables passed from the Service Campaign. By using the format {!$Context.serviceAgentPrompt} on the Agent detail page, the agent uses the prompt instructions defined in your campaign. To prevent the system from showing a raw variable name if the prompt is missing, add fallback logic to your Omni-Channel flow.

![Proactive Agentforce Agent](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/proactive_service/welcommessage1.png)

1. From the Agentforce Service agent detail page, find the welcome message field.
2. Enter the dynamic variable `{!$Context.serviceAgentPrompt}` so that the agent can run campaign-specific instructions.
3. Open your proactive Omni-Channel flow in Flow Builder.
4. Create a Flow Formula element to handle empty variables.
5. Use the formula `IF(ISBLANK({!serviceAgentPrompt}), "I'm here to assist you with any queries you might have.", {!serviceAgentPrompt})` to provide a generic greeting if the campaign prompt is null.
    
    ![Formula to provide a generic greeting if the campaign prompt is null](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/proactive_service/welcomemessage2.png)
6. Add an Update Records element before the routing action to set the MessagingSession.serviceAgentPrompt field using your new formula.
7. Save and activate the flow to make sure the agent uses the updated welcome message logic.