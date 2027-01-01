---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c1e7e6003d7ad84aa73fdc4a608a0444a3753eed7b294500d025ae2a0a1114f
title: Capture Post-Meeting Insights with Voice Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_post_meeting_notes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_post_meeting_notes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 031be50d123bb33acc54e44bdabd42393fb03fd751eb5c09c80574eae828a5a4
description: Capture critical context on the go. Use Post-Meeting Voice Notes to record your thoughts immediately after any meeting that wasn't transcribed.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Capture Post-Meeting Insights with Voice Notes

Capture critical context on the go. Use Post-Meeting Voice Notes to record your thoughts immediately after any meeting that wasn't transcribed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise, Performance, Unlimited, </strong>and<strong> Agentforce 1 Sales </strong>Editions.</td></tr></tbody></table>

Because this is a single-user feature, there’s no need for verbal consent workflows. The app automatically attributes the audio to the logged-in user and handles transcription entirely on-device, syncing the text directly to Einstein Conversation Insights. Transcription happens locally, meaning zero cloud audio storage and no raw audio data residency concerns.

## Requirements for Post-Meeting Voice Notes

- This feature requires Einstein Conversation Insights (ECI) and the Seller-Focused Mobile Experience.
- This feature requires NPU-capable iPhones, iPads, or Android devices.

## Capture Post-Meeting Voice Notes

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)

Note This feature is automatically enabled if you have In-Person Meeting Assistant enabled.

- Make sure that you have the In-Person Meeting Assistant enabled:
    
    - Select **Salesforce Go** from the Setup dropdown and go to the Einstein Conversation Insights feature.
    - Turn on the **In-Person Meetings** toggle.
- Make sure that your mobile app configuration has the new Seller Experience (Sales Cloud Mobile) enabled.
- From the meeting details page for the meeting you want to capture notes for, select **Enter Post-Meeting Voice Notes**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)

Note In-Person Meeting Assistant is for live meetings where transcription is running. Post-Meeting Voice Notes for everything else. The two features are designed to complement each other, not compete.

## Considerations for Post-Meeting Voice Notes

- You can add voice notes to meetings that aren’t transcribed beginning from one hour before the meeting start time to 24 hours after the meeting ends.
- The "Recent" section of the homepage pulls past 5 meetings that you own from the last 24 hours that aren't already transcribed, ordered from most recent to least recent.
- This feature is supported on iPhones, and on iPads with an M4 chip or newer.
- The locale of the device determines the language of the transcription. Post-Meeting Voice Notes supports these languages: Arabic, Chinese (Simplified and Traditional), Dutch, English (Australia), English (England), English (India), English (Ireland), English (New Zealand), English (Scotland), English (US), French (Canada), French (France), German, Italian, Japanese, Korean, Polish, Portuguese (Brazil), Portuguese (Portugal), Russian, Spanish (Spain), Spanish (US)
- To make sure that an Android device can reliably transcribe, make sure that it meets these hardware requirements:
    
     
    | Requirement | Minimum |
    | --- | --- |
    | **Android Version** | 13 or later |
    | **Total RAM** | 8 GB |
    | **CPU Cores** | 6 |
    
    For more information on device requirements, see [Requirements for the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_requirements.htm&type=5&language=en_US).