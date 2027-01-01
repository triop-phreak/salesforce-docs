---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d806d897f4d7f06685649460f583172e93d477ceadada6d91d328f5c72a5b79b
title: Customize Post-Chat Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/snapins_chat_configure_post_chat_survey.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.snapins_chat_configure_post_chat_survey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 091a8a5f60fa3cad26f486c8400bf5458f025c2fee092ac2e5848618b6c35b3d
description: Use Salesforce Feedback Management to gather feedback at the end of a chat session. When customers choose to participate at the end of a session, a survey opens within the chat window to complete.
products:
  - Service Cloud
release: "264"
---
# Customize Post-Chat Surveys

Use Salesforce Feedback Management to gather feedback at the end of a chat session. When customers choose to participate at the end of a session, a survey opens within the chat window to complete.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35332e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35332e55 ">To set up Embedded Chat:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35332e55 ">Customize Application AND Modify Metadata</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35332e55 ">To select a post-chat survey:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35332e55 ">Salesforce Surveys Advanced Features</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

![A screenshot of a post-chat survey in a chat window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/support_legacy/images/chat/snap_ins_post_chat_survey.png)

To open a post-chat survey within the chat window on your website, allow inline framing of surveys within the URL on the Session Settings page. This feature is available with the Salesforce Feedback Management license.

1. From Setup, in the Quick Find box, enter Session Settings, and then select **Session Settings**.
2. Navigate to the **Trusted Domains for Inline Frames** section and select **Add Domain**.
    
    ![Sessions Settings panel with Trusted Domains for Inline Frames and Add Domain selections highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/support_legacy/images/chat/embedded_chat_survey_inline.png)
3. Enter your domain name and select **Surveys** as the IFrame Type.
    
    Use an accepted domain format: \*.example.com or https://example.com.
4. **Save** your work.

Surveys must be enabled with at least one active survey. Only active surveys can be used to gather post-chat feedback.

1. From Setup, in the Quick Find box, enter Embedded Service, and then select **Embedded Service Deployments**.
2. To add a post-chat survey, select **View** by an existing embedded service deployment.
3. Click **Edit** next to Chat Settings.
4. In the Chat Setting header, click **Edit**.
5. In the Post-Chat Settings section, search and select any active survey.
    
    ![Select a survey to send post chat.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/support_legacy/images/chat/snap-ins_post_chat_embedded.png)
6. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note : If your company domain hosts the chat, you must allow list it.

A survey invitation is generated each time a customer decides to provide feedback. If the pre-chat form is configured to associate customer information with Salesforce records, the survey invitation is also associated with the same Salesforce records.

#### See Also

- [Salesforce Feedback Management](https://help.salesforce.com/s/articleView?id=xcloud.concept_salesforce_surveys.htm&type=5&language=en_US)