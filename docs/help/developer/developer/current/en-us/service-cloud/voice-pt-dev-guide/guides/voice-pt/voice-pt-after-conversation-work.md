---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ae677695b6723e0b8064b315ef5b86ef62d68ba71a7d2a5249d908af2d1e343
title: After Conversation Work
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-after-conversation-work.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-after-conversation-work.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c7c4ca9789003ed632231acae627aba4b4904c9c1721d38ccdf7a0901f3908c
products:
  - Service Cloud Voice
---

# After Conversation Work

After Conversation Work (ACW) gives reps a set amount of time after a customer conversation to wrap up their work before they start a new conversation.

In order for reps to configure After Conversation Work, follow these steps to support the feature:

1.  Fire an AFTER_CALL_WORK_STARTED event (using the [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.html) method) with the callId to trigger after conversation work for the rep.


    1.  Fire this event regardless of whether the org has enabled After Conversation Work. In case After Conversation Work isn’t enabled, this event is ignored.
    2.  If there’s a case (for example, a missed call) when the rep isn’t put into wrap-up mode in the telephony system, the connector must not fire the AFTER_CALL_WORK_STARTED event.
    ```nolang
    publishEvent({ eventType: Constants.VOICE_EVENT_TYPE.AFTER_CALL_WORK_STARTED, 
      payload: { callId: <uniqueCallId> }
    });
    ```

2.  Implement the [`wrapUpCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-wrapupcall.html) method in the connector. The implementation of this method must remove the rep from wrap-up and put the rep back into the queue for receiving calls.
3.  If you have Sales Engagement setup in your org and you’d like to advance a cadence after your rep wraps up a call, fire `WRAP_UP_ENDED` (using the `publishEvent()` method) event after you receive `wrapUpCall()`, with the following sample payload.

    ```javascript
    { 
     callType: 'outbound' , 
     callId: <callId>, 
     callStatus: 'ended' 
    }
    ```


**See Also**  


-   [*Service Cloud Connector API Reference*](https://developer.salesforce.com/docs/service/service-connector-api/overview)

-   [*Service Cloud Connector API Reference*: Get Started with the Service Cloud Connector API](https://developer.salesforce.com/docs/service/service-connector-api/guide/service-connector-api-get-started.html)

-   [*Service Cloud Connector API Reference*: wrapUpCall](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-wrapupcall.html)
-   [*Service Cloud Connector API Reference*: publishEvent](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.html)

-   [*Salesforce Help*: Configure After Conversation Work Time](https://help.salesforce.com/s/articleView?id=service.omnichannel_configure_after_conversation_work_time.htm&type=5)
-   [*Release Notes*: Give Agents Time for After-Conversation Work (Pilot)](https://help.salesforce.com/articleView?id=release-notes.rn_voice_acw.htm&type=5&release=230)

