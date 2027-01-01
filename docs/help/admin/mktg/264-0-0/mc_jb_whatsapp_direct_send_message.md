---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b323a151946539adfa38ca017431837bb465a2101b6553be3755c10320c1403e
title: Create a Direct Send Quick Reply Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_whatsapp_direct_send_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_direct_send_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba330783840f99ef3ae62416f772e4171c971efb1dbe2f82c9c4fec58ec6c399
description: Send WhatsApp messages to your customers without creating or managing templates by using Direct Send quick reply messages in Journey Builder. Direct Send automatically matches your message content to a template, so you can reach customers quickly without waiting for template approvals.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Direct Send Quick Reply Message

Send WhatsApp messages to your customers without creating or managing templates by using Direct Send quick reply messages in Journey Builder. Direct Send automatically matches your message content to a template, so you can reach customers quickly without waiting for template approvals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26207e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26207e40 ">To create messages: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26207e40 ">Marketing Cloud Administrator, Marketing Cloud Channel Manager, or Marketing Cloud
              Content Editor/Publisher </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26207e40 ">To manage journeys: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26207e40 ">Marketing Cloud Administrator, Marketing Cloud Channel Manager, or Marketing Cloud
              Content Editor/Publisher </td>

          </tr>
        </tbody>
      </table>

1. In Journey Builder, open or create a journey.
2. Add a message activity and select **Direct Send Quick Reply Message**.
3. Fill in the message details:
    1. Enter header text (up to 60 characters).
    2. Enter the message body (up to 1,024 characters).
4. Add up to three quick reply button labels (up to 20 characters each).
5. Save the message.
6. For the channel, select **UCP Channel**.
7. Validate the journey, then activate it to start delivering messages.

After you activate the journey, Direct Send messages are delivered as customers enter it. Monitor delivery results in journey analytics.