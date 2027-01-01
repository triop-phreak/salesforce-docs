---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a76fea24b8e8e4e048f050708d232a7bd984aa58dfeb3faf4381d11a7f899c33
title: Configure the Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_enable_personalization_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_enable_personalization_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab049bcd79359b378b2026b2893deb8db4d360b907c307eaea24bc4308a7b0c0
description: Configure and update your agent to handle user queries and deliver personalized recommendations.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure the Agent

Configure and update your agent to handle user queries and deliver personalized recommendations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6053e35">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6053e35 ">To build and manage Service Agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6053e35 ">
              <p>Manage Agentforce Service Agents </p>
              <p>AND</p>
              <p> Manage AI
                Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Meet these prerequisites before configuring the agent to identify the individual and provide recommendations.

- [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
- [Set Up a Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&language=en_US).
- Connect the service agent to your website. For detailed instructions, see [Prepare a Salesforce Org for Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_prepare_org_1.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)

Note To ensure that links to external sites or content generated from external domains work correctly, you must add any external URLs your agent uses to an allowlist. You can do this by adding the domains to the Trusted URLs list in Setup or by including the specific URLs in the agent's instructions. If a URL is not on an allowlist, the agent's response containing the link is blocked. For more information or instructions, see [this Knowledge article](https://help.salesforce.com/s/articleView?id=005135034&type=1&language=en_US).

1. Use the following method to identify the individual through pre-chat data, and map the data to the flow variables. To send query events, your agent needs your connector's App Source ID and the Tenant-Specific Endpoint for your Data 360 instance along with the Individual ID.
    1. In the Messaging Session object, create two custom text fields named Individual\_ID and Connector\_App\_Source\_Id. For more information, see [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US).
    2. In the Agent Builder, add the created fields to the Included Fields list in the Context Variables for the agent to use. For more information, see [Use Context Variables in Agent Conversations](https://help.salesforce.com/s/articleView?id=ai.service_agent_context_variables.htm&language=en_US).
    3. Create a pre-chat form and add the hidden custom fields Individual\_ID and Connector\_App\_Source\_Id to it. For more information, see [Customize Pre-Chat for Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_custom_prechat_3.htm&language=en_US).
    4. Map the pre-chat custom fields Individual\_ID and Connector\_App\_Source\_Id to the messaging channel and update the inbound omni-channel to store the field value in the Messaging Session object. For more information, see [Map Pre-Chat Values in Omni-Channel Flow](https://help.salesforce.com/s/articleView?id=service.miaw_map_messaging_2.htm&language=en_US).
        
        ![Image displaying how Individual ID and App Source ID are set as fields in the flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_agentforce_set_individual_id.png)
    5. Route the records to your agent. For more information on routing to your agent, see [Route Work Items to Queues](https://help.salesforce.com/s/articleView?id=service.omnichannel_route_to_queues.htm&language=en_US).
    6. In Data Cloud Setup, search for and select Websites & Mobile Apps.
    7. Select the website and scroll to the bottom to find the App Source ID under Integration Guide.
        
        The App Source ID is highlighted in the following image.
        
        ![Image showing the highlighted App Source ID in Data360 setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_agentforce_copy_app_source_id.png)
    8. Copy the ID.
    9. To fetch the Individual ID from the Web SDK, use this JavaScript snippet in your website code, depending on the website type.
        
        `// Fetch Individual ID using getAnonymousId function from SalesforceInteractions SDK const chatIndividualId = SalesforceInteractions.getAnonymousId();`
    10. To send the Individual ID as well as the copied App Source ID to the agent, use this JavaScript snippet in your website code, depending on the website type.
        
        `// Send Individual ID and Connector_App_Source_Id to ASA embeddedservice_bootstrap.prechatAPI.setHiddenPrechatFields({"Individual_Id" : chatIndividualId, "AppSource_Id": "e9afad00-1b84-4381-b76e-984e1fa26841";})`
        
        For more information, see [Hidden Pre-Chat in Enhanced Web Chat](https://developer.salesforce.com/docs/service/messaging-web/guide/pre-chat.html).
2. In Agent Builder, add the Personalized Recommendations topic to your agent. This topic includes two key actions: Personalization: Understand User Intent and Personalization: Get Personalization Recommendations. For more information, see [Add a Topic from the Asset Library](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_add_standard.htm&language=en_US).
3. Edit the topic instructions to update the response format to match your product or content catalog. For information on editing a topic, see [Edit a Standard Topic](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_edit.htm&language=en_US).

#### See Also

- [_Salesforce Help:_ Personalization: Get Recommendations](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_persnl_get_personalized_recommendations.htm&language=en_US)
- [_Salesforce Help:_ Personalization: Understand User Intent](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_persnl_understand_user_intent.htm&language=en_US)
- [_Salesforce Help:_ Map Pre-Chat Values in Omni-Channel Flow](https://help.salesforce.com/s/articleView?id=service.miaw_map_messaging_2.htm&language=en_US)
- [_Salesforce Help:_ Use Context Variables in Agent Conversations](https://help.salesforce.com/s/articleView?id=service.agent_context_variables.htm&language=en_US)