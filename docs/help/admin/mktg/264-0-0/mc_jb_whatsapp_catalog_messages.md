---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fea4ff0c90b4414b996d6b14c51b67d25d772095f9fe0bd9edf00b4046d7125b
title: Create Single Catalog and Multi-Catalog WhatsApp Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_whatsapp_catalog_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_catalog_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0a33d8a17745d303f474fd78eb50f7336ad7249eb32f7d681c233b209d9a7c9
description: Showcase your products directly within WhatsApp conversations in a rich and interactive format. Highlight a single product or display multiple items so customers can browse your catalog without leaving the conversation.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create Single Catalog and Multi-Catalog WhatsApp Messages

Showcase your products directly within WhatsApp conversations in a rich and interactive format. Highlight a single product or display multiple items so customers can browse your catalog without leaving the conversation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20742e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20742e40 "> To create messages: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20742e40 "> Marketing Cloud Administrator, Marketing Cloud Channel Manager, or Marketing Cloud
              Content Editor/Publisher </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20742e40 "> To manage journeys: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20742e40 "> Marketing Cloud Administrator, Marketing Cloud Channel Manager, or Marketing Cloud
              Content Editor/Publisher </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Catalog is supported only in accounts with Unified Messaging. For more information, contact your Account Executive.

1. In Content Builder, select **Create | Chat Messaging | WhatsApp Template Message**.
2. To see your approved templates, click **Browse**.
3. Select the template you want to use, and click **Select**.
4. Select the language you want to use, and click **Next**.
5. Enter the body text and replace the variable values.
6. Configure the product details based on your template type.
    1. Single Product: Enter the Catalog ID and Product ID of the item you want to feature.
    2. Multi-Product: Select the main product to display in the message header.
7. For multi-product messages, organize your catalog into sections.
    1. Under Multi-Product Template, click **Add Section** and enter a section title, such as Best Sellers.
    2. Click **Add Item**, and then enter the Product ID for each item you want to include in that section.
8. Save your changes.

Your template message is ready to [send in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_send_template_messages_in_journey_builder.htm&release=264.0.0&type=5 "After you personalize your template messages, use Journey Builder to start sending.").