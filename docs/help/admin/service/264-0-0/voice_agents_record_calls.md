---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1992e9f98b2b74587096a546666390ebd192d90b1c83106edbd212d065569ec5
title: Pause Call Recording to Honor Customer Privacy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_agents_record_calls.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_agents_record_calls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d94b7684c7c48223e52896bb08d67414d6f7c62ab6680a1c881d89ee17dfd9f
description: Some companies automatically record calls for training and quality purposes. Your customers and your company sometimes prefer not to record certain information for privacy and legal compliance reasons. Honor your customer’s privacy and protect your company when a call is recorded by pausing the recording when sensitive information is exchanged. Resume the recording when it’s appropriate.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Pause Call Recording to Honor Customer Privacy

Some companies automatically record calls for training and quality purposes. Your customers and your company sometimes prefer not to record certain information for privacy and legal compliance reasons. Honor your customer’s privacy and protect your company when a call is recorded by pausing the recording when sensitive information is exchanged. Resume the recording when it’s appropriate.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27453e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27453e78 ">To pause and resume call recordings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27453e78 ">Control Call Recordings</td>

          </tr>
        </tbody>
      </table>

The default setting for call recording depends on your telephony provider and its configuration. For Amazon Connect, call recording is turned on by default. If your company is using the sample Amazon Connect contact flows that Salesforce provides, then call recording begins when the call is connected to a rep. An administrator can configure when calls are recorded in the contact flows in Amazon Connect.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important For data protection reasons, all users with access to Salesforce Voice call recordings must agree to being recorded. Salesforce doesn't use these recordings for any purpose. The first time a user tries to listen to a call recording or make or receive a call, they see a message asking them to agree to being recorded. If the user doesn’t agree, they can’t make or receive calls or listen to call recordings, and they’re prompted again the next time they log in.

1. To pause the recording, click **Recording** in the Omni-Channel utility or the **Recording** radio button in the Phone component.
    
    ![Recording button in the Omni-Channel utility and in the Call Controls component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_omni_utility_recording_v2.png)
2. To resume recording, click the button again.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
    
    Note During warm transfers and internal calls initiated through the phone book in Service Cloud Voice with Partner Telephony, use the Conversation component to confirm the current transcription status. When a rep pauses or resumes recording, the other rep's phone controls and Omni-Channel utility don't reflect the recording state change.

#### See Also

- [Listen to and Collaborate on Voice Call Recordings](https://help.salesforce.com/s/articleView?id=service.voice_agents_listen_call_recordings.htm&release=264.0.0&type=5 "To review a voice call, ensure compliance, and collaborate on customer issues, listen to call recordings in the Call Audio Player. To share information, ask questions, like and reply to comment threads, and mention colleagues and groups, comment directly on the recording. After a comment is created, you can respond in the Call Audio Player component or Chatter Feed.")