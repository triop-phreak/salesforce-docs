---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68f448407cb637b57fa6b8e4a5d43dff1196efc963fc68b6167fcd43881b48b3
title: Record Personalized Voicemail Greetings for Inbound Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_personal_grtng.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_personal_grtng.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 279478cee3864874a29753a2ad411f3794f2de95bc667413ce7264f6df10d41b
description: Improve the calling experience for your customers by recording voicemail greetings that play automatically when you’re unable to answer a call. Any messages that your callers leave in response are stored in your voicemail box for you to review at any time.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Record Personalized Voicemail Greetings for Inbound Calls

Improve the calling experience for your customers by recording voicemail greetings that play automatically when you’re unable to answer a call. Any messages that your callers leave in response are stored in your voicemail box for you to review at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d54297e66">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54297e66 ">To record and use voicemail greetings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54297e66 ">Manage Voicemail Greetings</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54297e66 ">To receive calls:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54297e66 ">Salesforce Voice Contact Center Rep</td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Your admin can clone the **Salesforce Voice Contact Center Rep** or **Admin** permission sets to enable the **Manage Voicemail Greetings** user permission. This feature is available for all users that belong to the cloned permission set. Admins can add or remove users from the permission set as required.

Applies to these telephony models

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony (if supported by your telephony provider)

You can record up to ten voicemail greetings and store them in your voicemail library. You must set one message as the default. If you haven’t set a default recording, the first message is automatically selected as the default.

1. From your profile, go to **Settings**.
2. In the Quick Find box, enter Voice, and select **Voicemail Settings**.
    
    ![Quick Find box, with Voicemail Settings highlighted under the Voice menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_greeting1.png)
3. To add a voicemail greeting, click **Add Voicemail Greeting**.
    1. Enter a name for the recording.
    2. **Upload a file** or **Record an Audio** from your preferred input device to create the voicemail message.
        
        The audio file that you upload must be in .wav format with an 8 kHz sample rate and mono channel.
4. Save your changes.
    
    Your voicemail greetings are shown in the **Inbound Voicemail Greetings** table. From here, you can reorder the list to change their priority.
    
    ![Inbound Voicemail Greetings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_greeting3.png)

Use the **Set Default** option to set a recording as the default greeting. Use the **Download** or **Delete** option to download or delete the recording.

If you’ve claimed phone numbers, or your admin has assigned them to you, link a specific voicemail greeting to each number so that your callers hear the most relevant message. For more information, see [Procure and Manage Phone Numbers](https://help.salesforce.com/s/articleView?id=service.phone_assignmnt.htm&release=264.0.0&type=5 "Procure and claim phone numbers for yourself without waiting for admins to assign them to you. You can choose from available local or standard company phone numbers, depending on your business requirements.").

If you created the S3 bucket and added it to your Amazon Connect instance manually, you must attach this CORS (Cross Origin Resource Sharing) configuration to the bucket:

```
[ { "AllowedHeaders": ["Content-Type"], "AllowedMethods": ["PUT"], "AllowedOrigins": ["https://yourdomain.lightning.force.com"], "ExposeHeaders": ["ETag", "x-amz-request-id", "x-amz-id-2"], "MaxAgeSeconds": 300 } ]
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note To use this feature with Salesforce Voice with Partner Telephony, your telephony provider must implement the `VFSProvider` apex interface.

## Listen to Voicemail Messages

View and listen to the voicemails that callers leave in response to your greeting message.

- Create a custom list view in the **Voice Calls** tab.
- Filter the list with the **Owner** as yourself and set the **CallOrigin** field value as **Voicemail**. See [Create List View](https://help.salesforce.com/s/articleView?id=xcloud.customviews_lex.htm&type=5&language=en_US) for more information.
    
    ![Custom List View on Voice Calls](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_greeting2.png)
- Select the required voicemail record and go to the **Recording** tab to play the message.

## Limitations of Voicemail Greeting

Keep these limitations of Voicemail Greeting in mind.

- You can’t delete a default recording. To delete your current default, first set a different recording as the default.
- You must access the **Voice** and **Voicemail Settings** tabs directly from a Lightning page. Otherwise, the uploads to the S3 bucket might be rejected due to Cross-Origin Resource Sharing (CORS) errors.
- To upload an audio file, it must be in .wav format, recorded with an 8 kHz sample rate and mono channel. This avoids playback issues such as distorted or robotic sound.

#### See Also

- [Salesforce Voice with Partner Telephony Apex Reference: VFSProvider](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_apex_reference.htm)
- [Object Reference for the Salesforce Platform: ConversationVendorInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationvendorinfo.htm)