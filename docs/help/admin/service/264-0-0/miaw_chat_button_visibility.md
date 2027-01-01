---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d59865e1535e80d2be836272f317ac0eee584fa62a11c357283d4ac4ab50b3a
title: Control Chat Button Visibility in Enhanced Chat
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/miaw_chat_button_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.miaw_chat_button_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c15f0ee82214f9ac5e41bfc8afb7560679e970f26f47904fdac8701b3a4a41f
description: Improve support efficiency by showing the chat button only when service reps are available. Set fallback queue limits per rep or across all reps, so your team manages demand effectively and customers connect only when support is ready to respond. When you turn on Chat Button Visibility in Enhanced Chat v1 or Agent Availability in Enhanced Chat v2, the chat button appears only when at least one rep is online and within the defined queue limits, and it automatically updates as availability changes.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Control Chat Button Visibility in Enhanced Chat

Improve support efficiency by showing the chat button only when service reps are available. Set fallback queue limits per rep or across all reps, so your team manages demand effectively and customers connect only when support is ready to respond. When you turn on Chat Button Visibility in Enhanced Chat v1 or Agent Availability in Enhanced Chat v2, the chat button appears only when at least one rep is online and within the defined queue limits, and it automatically updates as availability changes.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note

Chat Button Visibility is available only when Enhanced Omni-Channel and Salesforce Edge Network are enabled for your org. If Salesforce Edge Network isn't enabled, [complete the setup first](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_route_my_domain.htm&type=5&language=en_US).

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
              <a name="miaw_chat_button_visibility__image_awc_qgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="miaw_chat_button_visibility__image_awc_qgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced Web Chat channels</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, standard and enhanced WhatsApp, standard and enhanced Facebook
              Messenger, standard and enhanced SMS, enhanced Apple Messages for Business, enhanced LINE,
              and Bring Your Own Channel</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Beginning in June 2025, Messaging for In-App and Web is changing its name to Enhanced Chat. During this transition, you can possibly see references to both names in our documentation. We wish we could magically update the name everywhere at once, and we thank you for your patience as we evolve.

1. From Setup, in the Quick Find box, enter Messaging Settings, and then select **Messaging Settings**.
2. To select the deployment you want to work with, click the arrow next to the deployment name, and then select **Edit**.
3. On the Messaging Settings page, in the Chat Button Visibility section, select **Check agent availability**. The button appears only when at least one rep is online and the waiting queue is below the configured limit.
    1. If the routing type is **Omni-queue**, rep and agent availability is checked in the primary queue.
    2. If the routing type is **Omni-flow** or **Agentforce Service Agent**, availability is checked in the fallback queue.
4. For Queue Limit Type, choose how to apply limits.
    1. Set **Queue Limit** to define the maximum number of chat requests that can be waiting in the queue across all online service reps in the applicable queue. When the overall waiting queue reaches this number, the chat button is hidden until capacity is available.
    2. Set **Queue Limit Per Rep** to define the maximum number of chat requests that can be queued for each service rep. When a rep’s waiting queue reaches this number, no additional chats are routed to them, and the chat button is hidden if all reps are at their limits.
5. Save your changes.
6. In Embedded Service Deployment Settings, click **Publish** to apply the changes.