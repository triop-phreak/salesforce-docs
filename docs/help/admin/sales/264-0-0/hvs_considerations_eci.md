---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f08ff6a2f0f8a8f861e83e3528ae49744a5dd0aafd2e938043c4b5854fe2cf81
title: Einstein Conversation Insights Considerations for Sales Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_considerations_eci.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_considerations_eci.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d18d596efc66e427c37a9f65187e413d29108213652885aa33eabb8597ae18a5
description: Learn about considerations for using Einstein Conversation Insights with Sales Engagement.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Einstein Conversation Insights Considerations for Sales Engagement

Learn about considerations for using Einstein Conversation Insights with Sales Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

## Einstein Conversation Insights

- Speaker identification can be based on call metadata provided by the vendor or the use of machine learning models. Transcript accuracy and speaker identification are not always accurate if incorrect information is received from the vendor or the machine learning model results are not accurate. We’re continually working to improve the quality of the speaker data. We recommend turning on [Optimal Speaker Separation](https://help.salesforce.com/s/articleView?id=sales.ci_speaker_separation.htm&type=5&language=en_US) to help improve the quality of transcripts and insights.
- To see transcripts from Zoom meetings, enable the Cloud recording and transcript features in Zoom in advance. After enabling the feature in Zoom, it can take some time before transcripts are available in Salesforce.
- We recommend connecting to your recording provider with the same email address as your Salesforce user profile, but it's not required. Participant matching and related record matching can use calendar and meeting data to get email participant info.
- Orgs can have up to 100 custom insights. Each insight can have a maximum of 25 keywords, with each keyword limited to 255 characters.
- The opportunity amount filter doesn’t support the currency format or decimals. When entering a new value in the opportunity amount filter, tab out of the widget to update the dashboard with your changes.
- If your org is using Opportunity Matching, the user placing the call needs access to the related opportunity for it to be matched for voice calls. User access isn’t required for opportunity matching with video calls.
- Video playback is affected when a session security setting is enabled. Video recordings may not always play when the **Use POST requests for cross-domain sessions** setting is enabled on the Sessions Settings page in Setup. This setting makes requests more secure, but can prevent the display of embedded content. For more information, see [Modify Session Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.admin_sessions.htm&type=5&language=en_US). The [known issue](https://issues.salesforce.com/issue/a028c00000x9p7FAAQ/) page describes a workaround.
- To delete video call records, the Modify All Data permission is required.
- To enable Einstein Conversation Insights, Change Data Capture is required. Change Data Capture is not provisioned in editions that don't support Einstein Conversation Insights, including Professional Edition.
- If your org has limited permissions available to the Automated Process user, make sure to preserve edit access to voice and video call objects, including VideoCall, VideoCallParticipant, VideoCallRecording, VoiceCall, and VoiceCallRecording. The Automated Process user needs access to these objects to update voice and video call records.
- To deactivate call processed notifications on a user level, navigate to your personal settings. Enter Activity Reminders in the Quick Find box, then select **Activity Reminders**. Deselect the **Show conversation reminders in Lightning Experience** option and save.