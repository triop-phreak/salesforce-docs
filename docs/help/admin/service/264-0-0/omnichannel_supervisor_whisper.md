---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1211a1c64a0ac30d1672335103c7949807bec6bdfc82fd1c16e9efb8fc25f63
title: Monitor and Support Your Service Reps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_supervisor_whisper.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_whisper.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 983d2475581458609f267f8e26c4b47ef5bdeb3d8982021a3b571f123b0bc1b3
description: Monitor and support your service reps in real time while they’re working with customers. While monitoring conversations in Command Center for Service, prioritize the ones with a raised flag. A flag can be raised when a service rep needs your help or a conversation intelligence rule detects a previously determined key word or phrase.
products:
  - Service Cloud
release: "264"
---
# Monitor and Support Your Service Reps

Monitor and support your service reps in real time while they’re working with customers. While monitoring conversations in Command Center for Service, prioritize the ones with a raised flag. A flag can be raised when a service rep needs your help or a conversation intelligence rule detects a previously determined key word or phrase.

When a service rep raises a flag to signal that they need help, you can hold a private 2-way conversation with them in Command Center for Service. Conversations for the Chat standard channel are 1-way only: service reps can send whisper messages to the supervisor, but the supervisor can't reply.

1. In Command Center for Service, look in the Flag column of the All Agents tab.
    
    A raised flag appears when service reps seek your help. Or you see an alert if conversation intelligence rules detect a certain word or phrase.
2. Click the raised flag to preview the service rep’s message to you. Optionally, you can lower the flag.
3. To see the full message, click **Monitor** to open the monitoring window (1) and send whisper messages to the service rep.
    
    ![The Call Monitoring modal appears inside Command Center for Service.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_command_center_for_service_exp_whisper.png)
4. If using [Einstein Conversation Translate (beta)](https://help.salesforce.com/s/articleView?id=service.messaging_translate_setup.htm&language=en_US), click the Translate button in the messaging conversation window.
5. When the service rep no longer needs help, you or the service rep can lower the flag.

If you close the monitoring window, you can reopen it to continue the conversation. The conversation doesn’t end until the call, messaging, or chat session ends. The service rep-supervisor conversation is added in real time to the conversation transcript.

#### See Also

- [Reduce Agent Handling Time with Conversation Intelligence](https://help.salesforce.com/s/articleView?id=service.voice_conversation_intelligence.htm&type=5&language=en_US)