---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d264270c1a5b37bed6dec87a6d2fe0d02b8b6a6cf230c5835aabd724d37fdd75
title: Set Up In-Person Meeting Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_transcription.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_transcription.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08315bca60b69d2deb1f568c27ec90b9e7cdd10e14cb681e7f050dc17c50f5b4
description: Transform face-to-face client interactions into actionable CRM data. With private and secure processing, you can capture AI-powered transcripts. Your data syncs automatically to Einstein Conversation Insights (ECI), eliminating manual entry and keeping you focused on the client.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Set Up In-Person Meeting Assistant

Transform face-to-face client interactions into actionable CRM data. With private and secure processing, you can capture AI-powered transcripts. Your data syncs automatically to Einstein Conversation Insights (ECI), eliminating manual entry and keeping you focused on the client.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise, Performance, Unlimited, </strong>and<strong> Agentforce 1 Sales </strong>Editions.</td></tr></tbody></table>

This feature requires Einstein Conversation Insights (ECI) and the Seller-Focused Mobile Experience.

To turn on In-Meeting Meeting Assistant:

1. Make sure that you have [Einstein Conversation Insights](https://help.salesforce.com/s/articleView?language=en_US&id=sales.call_coaching_setup.htm&type=5) set up and [Sales Cloud Mobile](https://help.salesforce.com/s/articleView?id=sales.sales_mobile_app_setup.htm&type=5&language=en_US) enabled.
2. Select **Salesforce Go** from the Setup dropdown and go to the Einstein Conversation Insights feature.
3. Turn on the **In-Person Meetings** toggle.
4. From the meeting details page for the meeting you want to transcribe, select **Launch Assistant**.
5. Check the mandatory consent box to confirm that all participants agree to be recorded.
6. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)
    
    Note In-Meeting transcription doesn’t support all languages. See the considerations section for the full list of supported languages.
    
    Select **Start Transcription**. The AI continues transcribing even if you lose connectivity or lock your screen.
7. The transcript continues even if you navigate away from the Salesforce App. You can use the Pause or Resume buttons on the meeting details page as needed.
8. Click **Stop Transcribing** to end the transcription.
9. After it is finished, the app uses smart tagging to distinguish voices. Match names to speakers or manually add attendees not on the original invite.
10. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)
    
    Note If you have access to Einstein Generative AI and Data Cloud, you can access more advanced features like call summaries, generative insights, and Sales Signals. See [Call Summaries Powered by Einstein Generative AI](https://help.salesforce.com/s/articleView?id=sales.eci_call_summaries.htm&type=5&language=en_US) for more information.
    
    Select **Save Meeting Notes** after assigning names to or adding a speaker. The transcript syncs instantly to ECI for your team to access. For more information on how to use ECI to leverage your transcript data, see [Einstein Conversation Insights](https://help.salesforce.com/s/articleView?language=en_US&id=sales.call_coaching.htm&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)

Note Because voice recognition works on probabilities, occasional errors can occur during transcription. Accuracy can vary by language and other factors like speech variations, audio clarity, and background noise.

Considerations for In-Meeting Transcription:

- For push notifications to work correctly, you must use Sales Cloud Mobile. Otherwise, you need to manually go to the event in Sales Cloud Mobile to start transcription.
- You must start the transcription while the meeting is active. The option disappears after the meeting time expires.
- The meeting audio is processed locally and is never recorded or stored. Only the text transcript is saved.
- As transcripts are stored locally during that login session, they’ll be lost if and when you log out of your account. When you log out of your account, transcripts from previous meetings won’t be accessible.
- Transcripts recorded while offline are stored locally on your device and automatically upload to the server once your internet connection is restored. Unsynced transcripts exist only on your device. Logging out before reconnecting will permanently delete any pending transcripts that haven't uploaded yet.
- Speaker assignment isn’t required to save the transcript and sync with ECI.
- Although transcription works offline, saving the transcript requires an internet connection.
- On-device transcription is supported on iPhones except the iPhone SE, and on iPads with an M4 chip or newer.
- The locale of the device determines the language of the transcription.
- In-Meeting Transcription supports these languages: Arabic, Chinese (Simplified and Traditional), Dutch, English (Australia), English (England), English (India), English (Ireland), English (New Zealand), English (Scotland), English (US), French (Canada), French (France), German, Italian, Japanese, Korean, Polish, Portuguese (Brazil), Portuguese (Portugal), Russian, Spanish (Spain), Spanish (US)
- To make sure that an Android device can reliably transcribe, make sure that it meets these hardware requirements:
    
     
    | Requirement | Minimum |
    | --- | --- |
    | **Android Version** | 13 or later |
    | **Total RAM** | 8 GB |
    | **CPU Cores** | 6 |
    
    For more information on device requirements, see [Requirements for the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_requirements.htm&type=5&language=en_US).

- **[Capture Post-Meeting Insights with Voice Notes](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_post_meeting_notes.htm&release=264.0.0&type=5)**  
    Capture critical context on the go. Use Post-Meeting Voice Notes to record your thoughts immediately after any meeting that wasn't transcribed.
- **[Configure Transcription Mode](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_transcription_mode.htm&release=264.0.0&type=5)**  
    Choose how the Salesforce mobile app transcribes audio for In-Person Meeting Assistant and Post-Meeting Voice Notes. You can select cloud-based transcription, on-device transcription, or a hybrid approach at the org level.
- **[Accelerate Meeting Follow-Ups with AI Suggested Actions](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_next_steps.htm&release=264.0.0&type=5)**  
    After a meeting transcript is available, the Salesforce mobile app presents a meeting summary, key decisions, and contextual next steps directly on the event record. You can review follow-up recommendations such as sending requested materials, updating an opportunity, or scheduling another meeting.