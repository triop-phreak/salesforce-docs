---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd7882fe754959069dcfa839b3c3f6fa905a2f388a1693c75b2d660efac8822e
title: Create a WhatsApp Limited Time Offer Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_whatsapp_limited_time_offer.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_limited_time_offer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d401e27ee0b7dee9ed1b189226cc2755ef3d825231aa80d535d2476a93bcb969
description: Encourage quick action by sending limited-time offers using a WhatsApp Template message. For example, announce a flash sale with a coupon code that expires at a specific date and time, encouraging customers to purchase right away.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a WhatsApp Limited Time Offer Message

Encourage quick action by sending limited-time offers using a WhatsApp Template message. For example, announce a flash sale with a coupon code that expires at a specific date and time, encouraging customers to purchase right away.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21132e39">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21132e39 ">To create messages: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21132e39 ">Marketing Cloud Administrator, Marketing Cloud Channel Manager, or Marketing Cloud
              Content Editor/Publisher</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21132e39 ">To manage journeys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21132e39 ">Marketing Cloud Administrator, Marketing Cloud Channel Manager, or Marketing Cloud
              Content Editor/Publisher </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Limited Time Offer is supported only in accounts with Unified Messaging. For more information, contact your Account Executive.

Before you create a limited time offer message, complete these tasks.

- Register as a developer on the Meta Developer Registration page and set up a new app in the App Dashboard.
- To send rich media, [Upload Media Via Graph API](https://developers.facebook.com/docs/graph-api/guides/upload).
- [Create WhatsApp message template](https://developers.facebook.com/docs/whatsapp/business-management-api/message-templates) for limited time offers using APIs and specify header, body, and footer for each card. For more information, see [WhatsApp Business Account Message Templates.](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account/message_templates)

1. In Content Builder, select **Create | Chat Messaging | WhatsApp Template Message**
2. To see your approved templates, click **Browse**.
3. Click the template you want to use, and click **Select**.
4. Select the language you want to use, and click **Next**.
5. Enter the body text and replace the variable values.
6. Enter when the offer expires, your preferred time zone, and a coupon code if applicable.
7. Save your changes.

Your template message is ready to [send in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_send_template_messages_in_journey_builder.htm&release=264.0.0&type=5 "After you personalize your template messages, use Journey Builder to start sending.").

#### See Also

- [_External Site_: Limited Time Offer](https://developers.facebook.com/docs/whatsapp/business-management-api/message-templates/limited-time-offer-templates/)