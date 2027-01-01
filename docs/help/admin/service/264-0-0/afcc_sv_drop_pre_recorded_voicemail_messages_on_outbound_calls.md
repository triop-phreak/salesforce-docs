---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e370513844154d86f8d21555175f4c5b876f652cf256d7cb88fa1b2eb5cc1774
title: Drop Pre-Recorded Voicemail Messages on Outbound Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_drop_pre_recorded_voicemail_messages_on_outbound_calls.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_drop_pre_recorded_voicemail_messages_on_outbound_calls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd752e96fb862aa1031d1f8dd8963c96cddfce2ef5682acba2744a2b74dd9bf4
description: Record and deliver pre-recorded voicemail messages during outbound calls. When a service rep reaches a user's voicemail, they can select a pre-recorded message and move on to the next work item, reducing call handling time and repetitive tasks.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Drop Pre-Recorded Voicemail Messages on Outbound Calls

Record and deliver pre-recorded voicemail messages during outbound calls. When a service rep reaches a user's voicemail, they can select a pre-recorded message and move on to the next work item, reducing call handling time and repetitive tasks.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d157572e63">User Permissions Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157572e63 ">To record, manage, upload, and drop and Voicemails</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157572e63 ">Agentforce Contact Center Admin, Rep, and Supervisor (Salesforce Voice) Permission Set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Your admin can clone the Salesforce Voice Contact Center Rep or Admin or Supervisor permission sets to enable the Use voicemail Drops user permission. This feature is available for all users that belong to the cloned permission set. Admins can add or remove users from the permission set as required.

You can manage your own library of pre-recorded messages. You can upload or record up to 10 voicemail messages. One message is always selected as the default. If you haven't set a default recording, the first message is automatically selected as the default.

## Add a Voicemail Drop

1. Go to **Settings** and select **voicemail Settings**.
2. To add a voicemail drop, click **Add voicemail Drop**.
3. In the Add voicemail Drop page, enter a voicemail name (for example, Service Visit).
4. Under select Method, select:
    
    - Upload a file: Click **Upload File**, and select an audio file from your device.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
        
        Note Supported file formats are WAV and MP3. Salesforce recommends uploading the audio from 15 to 45 seconds, with a maximum duration of less than 120 seconds.
    - Record an audio: Select **Record an audio**, select your microphone from the Input Device drop-down list, click **Record**, speak your message, and click **Stop Recording**.
5. Click **Save**.
    
    The voicemail messages are listed in the Outbound Voicemail Drops table. From here, you can reorder the list to change their priority.
    
    Use the Set Default option to set a recording as the default message. Use the Download or Delete option to download or delete the recording.
    
    After uploading the file to voicemail, refresh the softphone page to reload the softphone and ensure the changes take effect.

## Drop a Voicemail During an Outbound Call

1. Open the Service Console and set your Omni-Channel status to **Voice Online**.
2. Enter the number and place an outbound call to a customer using the Omni-Channel phone widget.
3. To add or shuffle voicemails, go to Omni-Channel settings, and click **Manage Voicemails** and **Add Voicemail Drop**.
    
    Only users with the voicemaildrop permission can view **Manage Voicemail** in the Omni Widget settings.
4. To end the call without dropping a voicemail message, click **End Call**.