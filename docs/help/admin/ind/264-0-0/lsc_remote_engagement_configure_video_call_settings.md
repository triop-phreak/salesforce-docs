---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 553cf30830a1d61ace4e73d4351015de315ca0817fb6e299d504de20c568be2f
title: Configure Video Call Settings with Twilio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_configure_video_call_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_configure_video_call_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 301ac2e7025b8c4aaeb57f5bf961cec737ef07ffb0f9f183dd86ae1538cc5c25
description: To support remote sessions with Twilio, configure video call settings in the Admin Console. These settings help you define and manage specific details about how your users can access and interact with remote sessions.
products:
  - Life Sciences
release: "264"
---
# Configure Video Call Settings with Twilio

To support remote sessions with Twilio, configure video call settings in the Admin Console. These settings help you define and manage specific details about how your users can access and interact with remote sessions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78794e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78794e66 ">To manage video call settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78794e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select **Remote Engagement**, and then select **Twilio Settings**.
3. Set the remote visit settings.
    
     
    | Field | Value |
    | --- | --- |
    | Remote Visit Channel | Select the [channel that you created for remote sessions](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_get_ready.htm&release=264.0.0&type=5 "Before you get started with remote engagement, complete a few tasks to prepare your org."). |
    | Video Call Link | Enter the URL of the Experience Cloud site page for accessing video calls. See [Create an Experience Cloud Site for Remote Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_create_experience_cloud_site.htm&release=264.0.0&type=5 "Enable attendees to join video call remote sessions by creating an Experience Cloud site."). |
    | Customer Video Call Link | If needed, enter a link to your organization's general video call scheduling location. |
4. Configure the settings for meeting invitations and messaging to meet your business needs.
    
    Sales reps can use Copy Link in the remote player to share meeting details with attendees through other channels. This option is available on both the mobile app and the desktop site, regardless of invitation settings.
    
    - **Send invitations with WhatsApp**: The host can send invitations with links to join remote sessions through their WhatsApp account from the remote player. Sending invitations with WhatsApp or email is available only in the Life Sciences Cloud mobile app.
        
        If WhatsApp is installed on the iPad, the invitation link opens in the WhatsApp app. If WhatsApp isn't installed, users can send the message through WhatsApp Web instead. Because WhatsApp Business isn't available as an iPad app, users log into WhatsApp Web to send invitations from their WhatsApp Business account.
        
        WhatsApp manages message delivery and account selection. The message is sent from the WhatsApp account that the user is signed into.
    - **Don’t send invitations for ad-hoc visits**: Prevent sending invitations for spontaneous, ad hoc visits. Ad hoc visits are available only in the Life Sciences Cloud mobile app.
    - **Don’t send invitations for past visits**: Prevent sending invitations for visits scheduled in the past. Visits are past when the current time is at least one minute after the scheduled end time, or if no end time exists, after its scheduled start time. The current time is the time when Salesforce processes the visit and prepares invitations, not when field users create visits in the Life Sciences Cloud mobile app. Visits created in the mobile app sync to Salesforce first.
5. Configure the settings for the video call experience based on your business needs.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note You can set these attendee settings only at the org level or guest user profile level.
    
    - **Attendees can share their screens**
    - **Hosts can record video calls**: Recording is available only in the Life Sciences Cloud mobile app.
    - **Attendees’ microphone on by default**: Automatically turn on attendees' microphones when they join remote sessions.
    - **Attendees’ cameras on by default**: Automatically turn on attendees' cameras when they join remote sessions.
    - **Use unsupported browsers**: HCPs and other attendees can join remote sessions from browsers that aren't fully supported, including some mobile browsers.
6. Configure the settings to capture signatures or consent from attendees during the session.
    
    If needed, [set up confirmation emails](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_send_confirmation_email.htm&release=264.0.0&type=5 "Send a personalized follow-up email to a healthcare professional (HCP) after you capture their consent or signature.") to send personalized follow-ups after capturing consent preferences or signatures from attendees.
    
    - **Remote signatures**: Hosts can trigger remote requests during the session to capture signatures for direct-to-practitioner products, samples, or product discussions.
    - **Remote consent**: Capture consent remotely during video calls. See [Set Up Remote Signatures for Remote Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_set_up_signatures.htm&release=264.0.0&type=5 "Enable your field reps to capture signatures from healthcare professionals (HCPs) during remote visits. Hosts can trigger requests to capture signatures for direct-to-practitioner products, samples, product discussions, or consent.").
7. Save the video call settings.

#### See Also

- [Configure a Custom Domain for Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_custom_domain.htm&language=en_US)