---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62d209507c65d3a5989891c3f33982ff6a6c3ab6123e42a9b4087cc2839f3a45
title: Create a WhatsApp Location Send Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_whatsapp_location_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_location_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 845f939c46aa22035efa4c283b94d93ac8b41dd598d956ac3064d7def9214e10
description: Help customers find your business by sending your location in a WhatsApp message. For example, if a customer has an upcoming appointment, send a message with your location, address, and a pinned map pin.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a WhatsApp Location Send Message

Help customers find your business by sending your location in a WhatsApp message. For example, if a customer has an upcoming appointment, send a message with your location, address, and a pinned map pin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49664e39">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49664e39 ">To create messages: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49664e39 ">Marketing Cloud Administrator, Marketing Cloud Channel Manager, or Marketing Cloud
              Content Editor/Publisher </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49664e39 ">To manage journeys: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49664e39 ">Marketing Cloud Administrator, Marketing Cloud Channel Manager, or Marketing Cloud
              Content Editor/Publisher </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Location send messages are supported only in accounts with Unified Messaging. For more information, contact your Account Executive.

1. In Content Builder, select **Create | Chat Messaging | WhatsApp Template Message**or **WhatsApp Session Message.**
2. If you're using a session message, for Message Type, select **Location Send**.
3. Enter the location's name, address, and coordinates in decimal degrees.
4. In the Preview Display, review the message.
5. Save your changes.

After you create a session message, [add it to a journey](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_send_session_messages_in_journey_builder.htm&release=264.0.0&type=5 "After you personalize your session messages, use Journey Builder to start sending.").