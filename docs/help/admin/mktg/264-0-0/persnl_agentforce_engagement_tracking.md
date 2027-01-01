---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 468767ae0c58079e3a1500a0c755672b49a82a693d63e4dfe620367e5a8e05ac
title: Set Up Agent Engagement Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_engagement_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_engagement_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a53fc170d8c090781358db460e7c7feecb00b2bca67c3ea6b5e35cbdd43a9d5a
description: To capture agent interactions and send them to Data 360 to further enrich profiles, configure event listeners. Agent engagement events track conversations, messages, and user actions. These events flow to Data 360 and update customer profiles for improved, future personalization.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Set Up Agent Engagement Tracking

To capture agent interactions and send them to Data 360 to further enrich profiles, configure event listeners. Agent engagement events track conversations, messages, and user actions. These events flow to Data 360 and update customer profiles for improved, future personalization.

Because these steps are technical, we recommend contacting your Salesforce account executive for assistance.

The following Enhanced Chat events are tracked by default.

  
| Event | Listener | Description |
| --- | --- | --- |
| Conversation Started | `onEmbeddedMessagingConversationStarted` | Customer begins a conversation |
| Conversation Closed | `onEmbeddedMessagingConversationClosed` | Conversation ends |
| Agent Ready | `onEmbeddedMessagingReady` | Agent component initializes |
| Message Sent | `onEmbeddedMessageSent` | Customer sends a message |
| Message Click | `onEmbeddedMessageClick` | Customer clicks a link in a message |
| Transfer Requested | `onEmbeddedMessagingConversationRouted` | Conversation routes to a human agent |

1. To connect web sessions to customer profiles, access your website's embedded messaging script, and then add `Individual_Id` as a prechat field.
    
    ```
    window.addEventListener("onEmbeddedMessagingReady", () => {
        const chatIndividualId = SalesforceInteractions.getAnonymousId();
        embeddedservice_bootstrap.prechatAPI.setHiddenPrechatFields({
            "Individual_Id": chatIndividualId
        });
    });
    ```
2. To capture agent engagement events and send them to Data 360, access your website's embedded messaging script, and then add the following event listener code.
    
    ```
    function addMiawEventListeners(eventListenerName, interactionName, eventType, attributes) {
        window.addEventListener(eventListenerName, (event) => {
            SalesforceInteractions.sendEvent({
                interaction: {
                    name: interactionName,
                    eventType: eventType,
                    attributes: attributes
                }
            })
        })
    }
    
    var attributes = {
        embeddedServiceDeployment: 'Your_Deployment_Name',
        conversationId: event.detail.conversationId
    }
    
    addMiawEventListeners('onEmbeddedMessagingButtonClicked', 'agent-click', 'agentEngagement', attributes)
    addMiawEventListeners('onEmbeddedMessagingConversationStarted', 'agent-conversation-started', 'agentEngagement', attributes)
    addMiawEventListeners('onEmbeddedMessagingConversationClosed', 'agent-conversation-closed', 'agentEngagement', attributes)
    addMiawEventListeners('onEmbeddedMessagingReady', 'agent-ready', 'agentEngagement', attributes)
    addMiawEventListeners('onEmbeddedMessageSent', 'agent-message-sent', 'agentEngagement', attributes)
    addMiawEventListeners('onEmbeddedMessageClick', 'agent-message-click', 'agentEngagement', attributes)
    ```

#### See Also

- [_Developers:_ Event Listeners](https://developer.salesforce.com/docs/service/messaging-web/guide/event-listeners.html)