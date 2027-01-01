---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a5c2bc4b5d12db4a77e266871d4364adeae87accebfd29b02d84dc5bfb1cea3
title: Using Enhanced Bots in Messaging Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_considerations_bots.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_considerations_bots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd3eabfe1843a1571c723ff53026dd0aadce8b38ccdd2ab6cbcd9f22cc88c1ac
description: To take advantage of Salesforce AI features, add an enhanced bot to your Enhanced Chat channels or enhanced Messaging channels. Standard Messaging channels support standard bots.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Using Enhanced Bots in Messaging Channels

To take advantage of Salesforce AI features, add an enhanced bot to your Enhanced Chat channels or enhanced Messaging channels. Standard Messaging channels support standard bots.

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
            <a name="messaging_considerations_bots__d1188e728"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_considerations_bots__d1188e728" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
            WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple Messages for
            Business, Enhanced LINE, and Bring Your Own Channel</td>

        </tr>
      </tbody>
    </table>

With enhanced bots, you can apply the flexibility of Omni-Channel Flow and powerful business rules to route conversations to and from a bot. Plus, add rich content such as files and hyperlinks to your bot conversations.

Keep these considerations in mind when working with enhanced bots.

- Enhanced bots can't be used in standard Messaging channels.
- You must use Omni-Channel Flows to route messaging sessions to bots.
- Bots can send files, but the same file sharing limits apply for both bots and service reps.
- In enhanced Messaging channels and Enhanced Chat, enhanced bots can send messaging components of these types: enhanced link, time selector, and questions with options.
- If your bot includes a question with static options and will be used in enhanced WhatsApp or Apple Messages for Business channels, use the Menu rather than the Buttons format when configuring it in the Bot Builder. If Buttons is selected, the end user doesn't see the question until they select an option.
- If your bot includes choice buttons with dynamic labels and two buttons labels are identical, the message isn't sent and service reps see an error.
- Messages sent by a bot to WhatsApp in quick succession may not be delivered in order depending on how the Meta API processes the messages.
- We recommend configuring your bot’s welcome dialog to be transparent with your customers.
    
    - Tell customers that they’re messaging with a bot.
    - Tell customers that conversation transcripts, even in conversations that include only a customer and a bot, are saved in Salesforce.
    
    To make sure that you address any compliance considerations, check with your legal counsel.

#### See Also

- [Set Up Enhanced Bots](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced.htm&type=5&language=en_US)
- [Considerations for Enhanced Bots](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_considerations.htm&type=5&language=en_US)