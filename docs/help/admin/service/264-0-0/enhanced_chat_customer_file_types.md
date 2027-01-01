---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4af524bcee7e5a7cd8a9cb977e02662fa2166e6c65d9643670fcdbb071c9e167
title: Customize the File Sharing Experience in Enhanced Chat
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/enhanced_chat_customer_file_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.enhanced_chat_customer_file_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5657583bc4df2212e54cfc57b4f4a9ff4ffdb19e36ffb312827e234e049bfcf
description: Choose which file types your users can send in Enhanced Chat and specify the maximum file size limit. The file sharing settings on the Messaging Settings Setup page apply to the files that end users send to service reps and AI agents.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Customize the File Sharing Experience in Enhanced Chat

Choose which file types your users can send in Enhanced Chat and specify the maximum file size limit. The file sharing settings on the Messaging Settings Setup page apply to the files that end users send to service reps and AI agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a name="enhanced_chat_customer_file_types__d962e335"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="enhanced_chat_customer_file_types__d962e335" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat and Enhanced Web Chat channels</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple
              Messages for Business, Enhanced LINE, and Bring Your Own Channel</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Messaging Settings, and then select **Messaging Settings**.
2. From the dropdown menu next to your channel name, select **Edit**.
3. In the Attachments section, select **Let customers send files to service reps and AI agents**. Then enter a maximum file size and select the file types that that end users can send to service reps and AI agents.
    
    By default, the maximum file size is 5 MB.
    
    End users can only send JPEG, PNG, and PDF files to AI agents. They can send up to 5 files in one message and up to 10 files in a conversation.
    
    End users can send over 900 file types to your service reps and service reps can send 14 file types to end users. For a full list, see [Supported File Types in Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.enhanced_chat_supported_file_types.htm&release=264.0.0&type=5 "In Enhanced Chat, end users can send over 900 file types to your service reps. Files appear as attachments that service reps can download to view.").
4. Click **Save**.
5. If you’re using Enhanced Web Chat, publish your embedded service deployment. If you’re using Enhanced In-App Chat, the changes appear if your SDK is on the latest version.
    1. From Setup, in the Quick Find box, enter Embedded Service Deployments, and then select **Embedded Service Deployments**.
    2. From the dropdown arrow to the right of your deployment, select **View**.
    3. Click **Publish**.
6. If you're deploying an AI agent to your Enhanced Chat channel, [set up file uploads for your agent](https://help.salesforce.com/s/articleView?id=ai.agent_file_upload_configure.htm&type=5&language=en_US).
7. If you’re adding your Enhanced Chat deployment to an Experience Cloud site that allows guest users, give them permission to upload files.
    1. From Setup, in the Quick Find box, enter Salesforce Files, and select **General Settings**.
    2. Select **Allow site guest users to upload files**.

- **[Prevent End Users from Sending File Attachments in Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.messaging_file_attachment_permissions.htm&release=264.0.0&type=5)**  
    Choose whether your end users can send file attachments to service reps in Messaging for In-App and Web.
- **[Supported File Types in Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.enhanced_chat_supported_file_types.htm&release=264.0.0&type=5)**  
    In Enhanced Chat, end users can send over 900 file types to your service reps. Files appear as attachments that service reps can download to view.

#### See Also

- [_Salesforce Help:_Send Images and Files in Messaging Sessions](https://help.salesforce.com/s/articleView?id=service.livemessage_agent_send_files.htm&release=264.0.0&type=5 "Sometimes, only a picture will do. Resolve customer inquiries faster by sending images and files during messaging sessions in Service Cloud.")