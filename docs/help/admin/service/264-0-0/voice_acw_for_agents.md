---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e724a2929a28eb0ee8d6cf9ad3daac4bc0051f0a5ef2c74a94a76ecb1f2824d6
title: Wrap Up After a Call
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_acw_for_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_acw_for_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 435d9e118a93a6e54db7018d4cee0fc6629ae5ba789edc27acc6476644c43833
description: Most customer service calls or messaging sessions require closing work after it ends—for example, you can send an email, update a case, or finalize your notes. When a conversation ends, you have a set amount of time to wrap up your work before you move on to the next customer. The After Conversation Work (ACW) component on a call or messaging record shows a countdown to help you manage your time.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Wrap Up After a Call

Most customer service calls or messaging sessions require closing work after it ends—for example, you can send an email, update a case, or finalize your notes. When a conversation ends, you have a set amount of time to wrap up your work before you move on to the next customer. The After Conversation Work (ACW) component on a call or messaging record shows a countdown to help you manage your time.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

![After Conversation Work component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_acw_component.png)

## How It Works

You have a set number of seconds to complete wrap-up tasks before you’re available for a new conversation. When time is up, your work is considered complete whether you close the record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note To wrap up a call faster, use Einstein Work Summaries to generate your call summaries for you.

## If You’re Done Early

If you finish your wrap-up work before an ACW period runs out, click **All Done** or close the record tab in the console to show that you’re ready to help the next customer. Making an outbound conversation or changing your status during the ACW period also ends the countdown and closes the agent work. If you log out of Salesforce during an ACW period without marking it done, the ACW period continues for a little over a minute.

## Extend Wrap-Up Time

If you need more time to finish your wrap-up work, click **Extend**. Your admin sets the extension time and how many extensions you can make on your work. An extension pauses the ACW timer to prevent you from being put back into available status before completing after conversation work.

## If a Call is Transferred

When a call is transferred from one rep to another, each rep’s ACW period begins the moment they exit the call. This behavior applies to both warm and cold transfers.

For Amazon Connect contact centers, a call can be transferred to a rep during active After Conversation Work time. The transferred call interrupts and ends ACW, and Omni-Channel no longer lists the previous call in a rep’s active work.

## If an Inbound or Outbound Call is Canceled

When a caller cancels an inbound call that hasn’t been connected to a rep or you cancel an outbound call, you don’t enter the After Conversation Work flow. Although the Voice Call tab can still be open and lower your rep capacity, the ACW component doesn’t appear. If the Respect Rep Capacity option is enabled, you don’t receive another call until you close the record tab in the console.

## Don’t see the ACW component, Extend button, or timer on a call or messaging record?

If you don’t see the ACW component or Extend button on a call or messaging record, your admin likely hasn’t set up the features. In this case, there’s no wrap-up work time limit or extend wrap-up work option. Keep the call record open in the console until you complete your work for the call. Then close the record so you’re available for another customer.

If you don’t see the timer, your org might have Omni-Channel Fallback Mode enabled. In this mode, ACW isn’t supported. To free up your capacity after a call or messaging session completes, click **All Done**.

#### See Also

- [Configure After Conversation Work Time](https://help.salesforce.com/s/articleView?id=service.omnichannel_configure_after_conversation_work_time.htm&type=5&language=en_US)
- [Use Work Summaries in the Console](https://help.salesforce.com/s/articleView?id=service.cc_generative_ai_use_work_summaries.htm&type=5&language=en_US)