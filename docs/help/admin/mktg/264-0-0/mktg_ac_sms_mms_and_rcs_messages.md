---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14cdc64426560f7640222eafe68f03cea78d4a0c949399509146b179c10eeee5
title: Create SMS, MMS, and RCS Messages in Agentic Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_ac_sms_mms_and_rcs_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_sms_mms_and_rcs_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12e8ecf7121d6f39ddf6f46a1b8000c1e55383408e1c91ea785ed41242f7e92c
description: Create SMS messages with real-time encoding checks, attach image, video, and audio to MMS messages, and design RCS rich cards with interactive actions in Agentic Content. Use the AI agent to generate and refine multi-channel campaigns across all three channels.
products:
  - Marketing
release: "264"
---
# Create SMS, MMS, and RCS Messages in Agentic Content

Create SMS messages with real-time encoding checks, attach image, video, and audio to MMS messages, and design RCS rich cards with interactive actions in Agentic Content. Use the AI agent to generate and refine multi-channel campaigns across all three channels.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78334e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78334e49 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78334e49 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78334e49 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78334e49 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">a CMS workspace contributor role
                of content admin or content manager</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create an SMS Message

1. In Agentic Content, create or open a message.
2. Select **SMS** as the channel.
3. Type your message in the content area.
4. Review the phone preview to check the encoding type, character count, and segment count. If encoding has switched to Unicode, review the highlighted characters in the preview.
5. To swap highlighted characters with GSM-7-compatible equivalents and reduce cost, select the encoding cleanup option in the preview.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)
    
    Note SMS messages use GSM-7 character encoding by default, which supports up to 160 characters per segment. If your message includes emojis, curly quotes, or accented characters, encoding switches to Unicode, which supports only 70 characters per segment. Unicode encoding can multiply your segment count and delivery costs.
6. When your message is ready, select **Publish** to send it to your workspace, or select **Send Test** to send a test message to a mobile device.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example Imagine your message contains the phrase "We'll be in touch" typed with a Word-style curly apostrophe. The phone preview shows Unicode encoding and highlights the apostrophe as the problem character. Selecting the encoding cleanup option replaces it with a straight apostrophe, switching encoding back to GSM-7 and reducing the message from two segments to one.

## Create an MMS Message

MMS messages support image, video, and audio attachments. The maximum file size is 500 KB. The media type picker filters to supported formats automatically.

1. In Agentic Content, create or open a message.
2. Select **MMS** as the channel.
3. Add your media attachment.
    - Select **Upload** to attach a file from your computer.
    - Select **Asset Library** to choose a file from your CMS.
4. Review the MIME type and file size shown in the attachment panel to confirm compatibility.
5. Add your message text. Review the file type and size in the phone preview.
6. When your message is ready, select **Publish** to send it to your workspace, or select **Send Test** to send a test message to a mobile device.

## Create an RCS Message

RCS supports three message types: Text, Media, and Rich Card. Rich Cards include a combination of media, a title, a description, and interactive actions such as opening a URL or dialing a number. At least one of media, title, or description is required for a Rich Card.

1. In Agentic Content, create or open a message.
2. Select **RCS** as the channel.
3. Select a message type: Text, Media, or Rich Card.
4. For Rich Card messages, complete the following steps.
    1. Add media by uploading from your computer, selecting from your CMS or Asset Library, entering a URL, or inserting a merge field.
    2. Enter a title and description as needed.
    3. To add an interactive action, select **Add Action**, then choose an action type. For Open a URL, enter the URL and an action identifier. For Dial a Number, enter the phone number and an action identifier.
    4. Complete field validation for each action before saving.
5. Review the message in the phone preview.
6. When your message is ready, select **Publish** to send it to your workspace, or select **Send Test** to send a test message to a mobile device.

To generate and refine messages, see [Refine Agentic Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_refine.htm&type=5&language=en_US) .