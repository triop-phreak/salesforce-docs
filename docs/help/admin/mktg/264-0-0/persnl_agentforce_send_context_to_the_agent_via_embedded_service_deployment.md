---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a49c1bc9e2ad07b3fae29a5ee66981c17661a6f71743bb08c8f49b293a0669d5
title: Send Context to the Agent via Enhanced Chat
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_send_context_to_the_agent_via_embedded_service_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_send_context_to_the_agent_via_embedded_service_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b64fe67020b9259b0809defa463456c4904772df6e6d5611750d7bf734dc5cad
description: To allow the agent to fetch context from the data graph, pass the Data 360 Web SDK anonymous ID to the chat client. This configuration makes the Individual_Id available to the agent.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Send Context to the Agent via Enhanced Chat

To allow the agent to fetch context from the data graph, pass the Data 360 Web SDK anonymous ID to the chat client. This configuration makes the Individual\_Id available to the agent.

```
window.addEventListener("onEmbeddedMessagingReady", () => {
   embeddedservice_bootstrap.prechatAPI.setHiddenPrechatFields({
      "Individual_Id": SalesforceInteractions.getAnonymousId()
   });
});

window.addEventListener("onEmbeddedMessagingConversationStarted", (event) => {
   SalesforceInteractions.sendEvent({
      interaction: { 
         name: 'conversation-started', 
         eventType: 'agentEngagement', 
         conversationId: event.detail.conversationId 
      }
   });   
});
```

For details on where to place this code, see [Configure a Data 360 Web Connector](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_web_connector.htm&release=264.0.0&type=5 "To enable real-time behavioral tracking and provide the IndividualId context for personalized agent conversations, create a Data 360 web connector. The web connector captures customer engagement events and sends them to Data 360, where they enrich customer profiles for improved personalization.").

#### See Also

- [_Salesforce Help:_ Set Up Enhanced Chat for Context Passing](https://help.salesforce.com/s/articleView?id=experience.support_context_passing_framework_enh_chat.htm&language=en_US)