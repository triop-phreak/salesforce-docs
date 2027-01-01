---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2911bcb6a721305031d0f0b39ca9cb0bc6c80492d8ea6e85ed50d8c98d1bba8
title: Leverage Voice Responses from Agent in the Consumer Goods Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_agentforce_voice.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_agentforce_voice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bdf58e7853f0c75159160017b970690c18dcd16b09ea6277ff530882419dbbc
description: Agentforce Voice lets you speak directly to the agent instead of typing. Tapping the voice button switches the chat container into Voice View to capture your spoken input and play spoken agent replies.
products:
  - Consumer Goods
release: "264"
---
# Leverage Voice Responses from Agent in the Consumer Goods Cloud Mobile App

Agentforce Voice lets you speak directly to the agent instead of typing. Tapping the voice button switches the chat container into Voice View to capture your spoken input and play spoken agent replies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> editions with Consumer Goods Cloud and Agentforce enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note You can use voice interactions with any Agentforce agent that has voice enabled, provided you have an active network connection.

1. Activate Agentforce Voice on the CG Cloud Mobile App.
    1. In **Setup**, find the ENABLE\_AGENTFORCE\_VOICE\_VIEW setting and click its **Edit** link.
    2. In **JSON Settings**, set `enabled` to `true` and `enabledOption` to `enabledForAll`, or configure targeted user access as needed.
    3. Save your changes.
2. Start and use a voice session.
    1. Open **Agentforce** from the mobile app navigation bar.
    2. Tap the voice (microphone) button in the chat view to launch the voice interface.
    3. Grant microphone access and speech recognition access on iOS when prompted on first use.
        
        If denied, voice cannot start, though text chat remains available.
    4. Speak your request and listen to the agent's spoken reply.
    5. Tap the close (X) button to end the voice session and return to the text chat thread.

When you close Voice View, you return to the chat thread in the Agentforce panel with your conversation history and a full transcription of the voice interaction available to review.

Review these behaviors and constraints when using Agentforce Voice:

- Voice turns and text turns appear sequentially in a single conversation thread.
- Moving the app to the background terminates the active voice session; return to the foreground and tap the voice button to start again.
- On iOS tablets, hiding the floating sidebar (such as opening a popup or keyboard) ends the voice session while preserving your chat history, whereas collapsing the sidebar keeps the voice session running.
- On iOS, finish or close Agentforce Voice before switching to Speech to Survey so the voice transcription pop-up does not overlap with survey speech input.