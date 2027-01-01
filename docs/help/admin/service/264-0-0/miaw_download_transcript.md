---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5e67d08f4bfed37b10c84e1660fcf44d1eda91ea88dc2de2de5418a002b2620
title: Allow End Users to Download a Transcript of a Messaging Session
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/miaw_download_transcript.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.miaw_download_transcript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8da3432fc924636e9a9c1eb807c4d1794d4fc1048880df6d44656ae634d1a60
description: While Enhanced Chat shows messaging history in the conversation window to verified end users, unverified end users want to review messaging history. Now, unverified and verified end users can download a PDF conversation transcript after the session ends.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Allow End Users to Download a Transcript of a Messaging Session

While Enhanced Chat shows messaging history in the conversation window to verified end users, unverified end users want to review messaging history. Now, unverified and verified end users can download a PDF conversation transcript after the session ends.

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
            <a name="miaw_download_transcript__d975e335"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="miaw_download_transcript__d975e335" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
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

## Turn On Download Transcripts

1. Before an end user can download a transcript of their Enhanced Chat conversation, an admin must enable it:
2. From Setup, enter Messaging Settings, and select **Messaging Settings**.
3. Click the downward arrow to the right of your channel, and select **Edit**.
4. Select **Let customers download their conversation transcripts**.
5. Save your changes.

You can't download a transcript from an app built on Mobile Publisher.

## Download a Transcript

To download a transcript of the chat conversation, an end user clicks the Menu icon, then selects **Request Chat Transcript**.

![Enhanced Chat v1 conversation window with Request Chat Transcript button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/miaw/miaw_download_transcript.png)

## What’s Included in a Downloaded Transcript

- A transcript can contain up to 200 conversation entries. A conversation entry is defined as a single block of text that was initiated by a service rep, end user, bot, Service agent, or auto-response.
    - If chatting with a service rep, a conversation entry includes updates about a service rep's status, such as joining or leaving the conversation.
    - If chatting with a Service agent, a conversation entry includes citations. While you can [customize the word Sources in the custom label file](https://help.salesforce.com/s/articleView?language=en_US&id=service.miaw_custom_labels.htm), it still appears in the transcript as Sources.
    - Read receipts and estimated wait time aren't considered conversation entries.
- Enhanced Chat v2 transcripts are text-only.
- All timestamps are in the GMT time zone and can’t be localized.
- These languages aren’t supported: Arabic, Hebrew, Amharic, Armenian, Bengali, Burmese, Georgian, Gujarati, Kannada, Khmer, Malayalam, Punjabi, Tagalog, Tamil, Telugu, Thai, Urdu, Yiddish.
- Unsupported characters are replaced with a “?”.
- Emojis either display in greyscale or text.