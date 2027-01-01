---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 855ed5c787d0f8c90d74f3cde76f59e32f83942f2149e090456cff28e96654ee
title: Add IVR to Your Omni-Channel Flow in Agentforce Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_add_ivr.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_add_ivr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f375e6f1ead0c8a62855052e81fb9868001614bb6716ca5f2c14bdd7c72042df
description: Manage the high volume of inbound calls and automate responses to repetitive inquiries with Interactive Voice Response (IVR). IVR lets your callers use self-service options for simple tasks like making appointments, checking balances, or resetting passwords.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Add IVR to Your Omni-Channel Flow in Agentforce Contact Center

Manage the high volume of inbound calls and automate responses to repetitive inquiries with Interactive Voice Response (IVR). IVR lets your callers use self-service options for simple tasks like making appointments, checking balances, or resetting passwords.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15610e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15610e64 ">To manage a recording:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15610e64 ">
              <p>Agentforce Contact Center Admin (Salesforce Voice) permission set.</p>
              <p style="margin-bottom:0;">Learn how to view <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&amp;language=en_US" target="_blank">permissions in this permission set</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

For IVR features to work as intended in your Omni-Channel flows, make sure you’ve [enabled Enhanced Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_upgrade_standard_to_enhanced.htm&type=5&language=en_US) in your org.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click the Omni-Channel flow that you want to modify. To create an Omni-Channel flow, follow [these steps](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_a_flow.htm&type=5&language=en_US).
3. In the section that you want to add IVR, click ![Add a component to a flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_add_icon.png), and then select **Play Prompt**.
4. Enter a name, description, and timeout length.
5. In the Prompt section, create the [record ID](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_recordid.htm&type=5&language=en_US) and mark it as available for input.
6. To enter text read by an AI voice profile, select **Message**. To use a prerecorded prompt, select **Media**.
7. For the text message, select a language and voice profile from the dropdown. Each language in the dropdown has a default voice profile. If you select a language and don’t select a voice profile, then the system selects the default voice profile for the language. To preview the voice profiles that are available out-of-the-box, click Preview Voice. For details on the available voice profiles in Salesforce Voice, see [Voice Profiles](https://help.salesforce.com/s/articleView?id=service.afcc_sv_voice_profiles.htm&release=264.0.0&type=5 "Engage better with your customers by customizing your IVR messages by using different voice profiles that are available out-of-the-box.").
8. You can also add language and voice profiles by using flow variables by clicking New Resource.
    1. Create a variable.
    2. Add an assignment before the Play Prompt invocable action that assigns a value to language and voice profile flow variables. Enter a value for the language flow variable and the voice profile flow variable based on the table in [Voice Profiles](https://help.salesforce.com/s/articleView?id=service.afcc_sv_voice_profiles.htm&release=264.0.0&type=5 "Engage better with your customers by customizing your IVR messages by using different voice profiles that are available out-of-the-box.").
    3. Use the variable in the Play Prompt invocable action to create the message.
9. If you select a text message, you can have either:
    1. A static text message that you can directly add. The message doesn’t contain any variables to customize it for the caller, for example, “Welcome to Astro Pop”.
    2. A dynamic text message that contains variables to customize the message for your caller, for example, “Hi Dan, welcome to Astro Pop”.
10. To add a dynamic text message, add a [Get Records element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_data_get.htm&type=5&language=en_US) before the Play Prompt element so the flow can get record details to be added in the customized text message.
11. From Prompt, create a Text Template resource and add your customized text message. For examples of customized messages with SSML, see Voice Control Options.
12. For Media prompts, select the media you want to play. .
    1. To add your media to the org, follow the [instructions here](https://help.salesforce.com/s/articleView?id=service.afcc_sv_add_new_custom_media.htm&release=264.0.0&type=5 "Assign media file from your repository to each custom media label. You can use the one you uploaded. Update or replace the assigned media at any time."). You can then select this media from the drop-down.
    2. To understand how the media can render, click **Preview Media**.
        
        ![Preview your media.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_preview_media.png)
    3. You can also use variables to add custom media. Use [an assignment element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_assignment.htm&type=5&language=en_US) in your flow to assign custom media to a variable, Then use this variable in the Play Prompt action to add custom media.
        
        ![Use the assignment variable to add a dynamic variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_dynamic_variable_ivr.png)
13. To manage user response, from the Response Details section turn on **User Response Settings**.
    1. Enter Dual-Tone-Multi-Frequency (DTMF) Response Values that match the instructions from your prompt. For more information on how to set DTMF values, see [this article](https://help.salesforce.com/s/articleView?id=service.afcc_sv_set_dtmf.htm&release=264.0.0&type=5 "At a high level, DTMF response values control whether the Play Prompt validates the caller’s DTMF input or simply captures it. The Play Prompt compares the caller’s input with the configured Response Value to decide whether to proceed or retry.").
    2. Enter a minimum and maximum input value length. This value corresponds to the DTMF values. For example, if your DTMF value is in single digits, the maximum and minimum input value length is 1.
    3. To let the caller end their input early, set a response delimiter.
    4. To set the amount of time available to the caller to enter their input, set the response timeout. If the customer doesn’t provide any input within this duration, the system plays the IVR prompt again.
    5. To set the maximum amount of time the customer has between selecting consecutive digits as input, set a digit timeout response. After this time has lapsed, the system treats any input digits as complete.
14. To give customers another chance to enter input, from the Response Retry section, turn on **User Response**.
    1. To select how many chances the customer is offered to provide input, enter a Retry Count.
    2. To customize the message played, select Customize retry message. Enter a static message or use flow variable to create a message. The system plays this message before repeating the main prompt. For example, “We couldn’t quite catch that.”
    3. To test the message, click **Preview Voice**.
15. Save your changes.

- **[Set DTMF Values](https://help.salesforce.com/s/articleView?id=service.afcc_sv_set_dtmf.htm&release=264.0.0&type=5)**  
    At a high level, DTMF response values control whether the Play Prompt validates the caller’s DTMF input or simply captures it. The Play Prompt compares the caller’s input with the configured Response Value to decide whether to proceed or retry.
- **[Voice Control Options](https://help.salesforce.com/s/articleView?id=service.afcc_sv_voice_controls.htm&release=264.0.0&type=5)**  
    Manipulate how text is spoken using Speech Synthesis Markup Language (SSML) tags and text normalization. This helps you configure prompts that align with brand tone and clarity, while accommodating multilingual and regulated enterprise scenarios.
- **[Languages and Voice Profiles](https://help.salesforce.com/s/articleView?id=service.afcc_sv_voice_profiles.htm&release=264.0.0&type=5)**  
    Engage better with your customers by customizing your IVR messages by using different voice profiles that are available out-of-the-box.