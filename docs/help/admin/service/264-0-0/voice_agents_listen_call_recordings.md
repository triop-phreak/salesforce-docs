---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22a40cebb89e06e2a9f591930755b25539e8cf543019bff26239b5f21a287503
title: Listen to and Collaborate on Voice Call Recordings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_agents_listen_call_recordings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_agents_listen_call_recordings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d48a9e135e70c02625008df9f0cf7ba01a27864d6d06e0008031432d781a041
description: To review a voice call, ensure compliance, and collaborate on customer issues, listen to call recordings in the Call Audio Player. To share information, ask questions, like and reply to comment threads, and mention colleagues and groups, comment directly on the recording. After a comment is created, you can respond in the Call Audio Player component or Chatter Feed.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Listen to and Collaborate on Voice Call Recordings

To review a voice call, ensure compliance, and collaborate on customer issues, listen to call recordings in the Call Audio Player. To share information, ask questions, like and reply to comment threads, and mention colleagues and groups, comment directly on the recording. After a comment is created, you can respond in the Call Audio Player component or Chatter Feed.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

If you don’t see the recording for a voice call, contact your admin to get access to the recordings. To listen to a voice call recording, you must belong to the contact center from which the recording originated unless Universal Call Recording Access is enabled.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important For data protection reasons, all users with access to Salesforce Voice call recordings must agree to being recorded. Salesforce doesn't use these recordings for any purpose. The first time a user tries to listen to a call recording or make or receive a call, they see a message asking them to agree to being recorded. If the user doesn’t agree, they can’t make or receive calls or listen to call recordings, and they’re prompted again the next time they log in.

1. To view the Voice Call list, open the Voice Calls tab.
    
    Alternatively, open the App Launcher, enter Voice, and select **Voice Calls**.
    
    ![App Launcher showing the search bar for items](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/scv_voicecall_list_view_search.png)
2. Click the Voice Call record for the call that you want to listen to.
3. To listen to the recording, click the Play icon on the Call Audio Player \[1\].
    
    ![Call Recording Player component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_call_audio_player_v2.png)
    
    - To fast forward or rewind by 15 seconds, click the circular arrows.
    - To change the playback speed, click the **1x** \[2\].
    - To skip to a different part of the call recording, click the audio indicator \[3\].
4. To comment, click the white space above the progression bar on the call recording and enter your comment.
    
    - To view a comment, click the diamond above the progression bar.
    - To follow a comment thread, click **Like**.
    - To respond, click **Reply**.
    - To mention a colleague or group, enter “@” and the name.
5. You can also view, reply to, edit, and delete comments on a call recording in the Chatter Feed.
    
    Comments are created in plain text. You can’t insert or attach images, file attachments, and rich text in the comments. You can insert emoji if you reply in the Chatter Feed, but not if you reply in the Call Audio Player.

To enable Salesforce and contact center users to listen to call recordings in the Call Audio Player, ensure that they have access to the recordings. If they don't have access, the Call Recording Player in the Service Console doesn’t appear. If you see the “You don’t have access to this content” error, ask your admin to check if single sign-on (SSO) is failing or timing out for you. See [Voice Call Recordings](https://help.salesforce.com/s/articleView?id=service.voice_call_recordings.htm&release=264.0.0&type=5 "To be trained, ensure compliance, and collaborate on customer issues, reps and others can listen to and comment on call recordings. Ensure the right users can listen to, pause, and resume the call recordings.").

#### See Also

- [Voice Call Recordings](https://help.salesforce.com/s/articleView?id=service.voice_call_recordings.htm&type=5&language=en_US)
- [Analyze Call Recordings for Insights](https://help.salesforce.com/s/articleView?id=service.voice_conversation_insights_intro.htm&release=264.0.0&type=5 "Give supervisors the data they need to coach reps on interactions with customers. Einstein Conversation Insights identifies key moments in conversation recordings to provide insight into call structure, rep talk/listen ratios, how and when customized keywords like product names are mentioned, and more.")