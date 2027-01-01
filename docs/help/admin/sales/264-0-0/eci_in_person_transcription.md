---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e64dcae1cbc760f634253c1991c594ff4f6c3cd7dba28c3420141c9bd30ea090
title: Considerations for In-Person Meeting Transcription
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eci_in_person_transcription.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eci_in_person_transcription.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 379068d4dcaab062bf67eece7965f0c3038b3a554eee159bbe30848d8fbeda63
description: To use In-Person Meetings, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for In-Person Meeting Transcription

To use In-Person Meetings, consider supported functionality, usage, limitations and allowances, limits, and other issues.

| Available in: Lightning Experience |
| --- |
| Available in **Starter**, **Pro**, **Enterprise**, **Performance**, **Unlimited**, and **Agentforce 1 Sales** Editions with Einstein Conversation Insights. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note This feature does not draw down credits for AI usage if your org has Agentforce for Sales, Service, or Industry add-on license, or if your org has Agentforce 1 Edition for Sales, Service, or Industry. For more information on generative AI credit consumption, see [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&language=en_US&type=5). Credits can still be consumed by data services in Data 360 and other related usage.

This feature requires the [Seller-Focused Mobile Experience with Salesforce Mobile](https://help.salesforce.com/s/articleView?id=sales.sales_mobile_app_setup.htm&language=en_US).

- Einstein Conversation Insights is not supported in Experience Cloud or Government Cloud.
- For push notifications to work correctly, you must use Sales Cloud Mobile. Otherwise, you need to manually go to the event in Sales Cloud Mobile to start transcription.
- You must start the transcription while the meeting is active. The option disappears after the meeting time expires.
- The meeting audio is processed locally and is never recorded or stored. Only the text transcript is saved.
- As transcripts are stored locally during that login session, they’ll be lost if and when the user logs out of their account. When you log out of your account, transcripts from previous meetings won’t be accessible.
- Speaker assignment isn’t required to save the transcript and sync with ECI.
- Although transcription works offline, saving the transcript requires an internet connection.
- On-device transcription is supported on iPhones except the iPhone SE, and on iPads with an M4 chip or newer.
- The locale of the device determines the language of the transcription.
- In-Meeting Transcription supports these languages: Arabic, Chinese (Simplified and Traditional), Dutch, English (Australia), English (England), English (India), English (Ireland), English (New Zealand), English (Scotland), English (US), French (Canada), French (France), German, Italian, Japanese, Korean, Polish, Portuguese (Brazil), Portuguese (Portugal), Russian, Spanish (Spain), Spanish (US)
- To ensure that an Android device can reliably transcribe, make sure that it meets these hardware requirements:
    
     
    | Requirement | Minimum |
    | --- | --- |
    | **Android Version** | 13 or later |
    | **Total RAM** | 8 GB |
    | **CPU Cores** | 6 |
    
    For more information on device requirements, see [Requirements for the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_requirements.htm&type=5&language=en_US).