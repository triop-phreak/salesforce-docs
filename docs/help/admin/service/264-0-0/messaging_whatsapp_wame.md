---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5341653a21dbe4e5bdd9002fd8f4a0d0da00abc1f1ef9b60000667b1d08059c
title: WhatsApp Account Model Evolution (WAME)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_whatsapp_wame.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_wame.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71fcc62d999d0ab1e91ec88974601c72f048a78f0f00a659f7eeeb1f46f12abb
description: Meta's WhatsApp Account Model Evolution (WAME) separates business phone numbers from partner-specific templates and billing. A WhatsApp Account holds the phone number, and each partner has a Messaging Account for its templates and billing. This structure supports sharing one phone number across multiple providers, with each provider billed separately.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# WhatsApp Account Model Evolution (WAME)

Meta's WhatsApp Account Model Evolution (WAME) separates business phone numbers from partner-specific templates and billing. A WhatsApp Account holds the phone number, and each partner has a Messaging Account for its templates and billing. This structure supports sharing one phone number across multiple providers, with each provider billed separately.

Meta migrates your existing accounts automatically, so you don't need to take any action. Your WhatsApp messaging in Service Cloud keeps working with no reconfiguration, and WAME adds no new SKU or add-on license.

## What Changes for Service Cloud

Meta auto-migrates your existing WhatsApp accounts. Your Omni-Channel routing, agent assignments, and messaging channel configuration continue to work with no changes.

Customer-initiated conversations within Meta's 24-hour service window are unaffected. Agents continue to receive and respond to WhatsApp messages through the Service Console.

If you use template messages for outbound notifications such as appointment reminders or case updates, your templates migrate into the WAME model. No reconfiguration is required.

Be aware of these limitations:

- Salesforce supports only the primary provider role. Standby partner, escalation partner, and AI conversation summary aren't supported.
- Salesforce doesn't pass a conversation to another provider or accept one passed to it.
- Each BSP manages opt-out processing independently. An end user who opts out through one provider can still receive messages from another. To mitigate this risk, use a single BSP or manually align consent across providers.
- You can't use Unified Conversation Platform (UCP) together with Enhanced WhatsApp on the same phone number.

## Conversation Routing

When your WhatsApp number is shared with another provider, conversation routing determines which partner receives each inbound message. Assign Salesforce as the primary partner for conversations on a WhatsApp number that you share with another provider. The primary provider receives inbound messages by default and owns the conversation.

In Meta:

- Add Salesforce as a partner on the phone number through Embedded Signup.
- Set Salesforce as the primary provider for each message category that Salesforce handles.
- Leave Salesforce out of the partners with conversation access (standby).
- Don't set Salesforce as the escalation partner.

Salesforce doesn't:

- Act as a standby provider, which has view-only access to a conversation
- Act as an escalation provider, which takes over a conversation from another provider
- Pass a conversation to another provider or accept one passed to it
- Show or store AI conversation summaries

If another provider takes over a conversation, Salesforce doesn't respond.

## Service Cloud Routing

When Salesforce is the primary provider, inbound WhatsApp messages route through your existing Omni-Channel configuration. WAME doesn't change how messages reach agents.

- Messages arrive through your configured WhatsApp messaging channel and follow your Omni-Channel routing rules (queue-based or skills-based).
- Agents handle WhatsApp conversations in the Service Console using the Messaging component.
- Einstein Bots connected to your WhatsApp channel continue to work.
- If you use WhatsApp for case creation, your flows and automation that create cases from messaging sessions are unaffected.

## Impact on Service Cloud Customers Who Don't Use Marketing Cloud

If you use WhatsApp only for service, WAME has minimal impact:

- Meta auto-migrates your account. No action is required.
- Your WhatsApp messaging channel in Setup, Omni-Channel routing, and agent experience don't change.
- If you share a WhatsApp number with another BSP for marketing while using Salesforce for service, set Salesforce as primary for service message categories and the other provider as primary for marketing categories in Meta.

#### See Also

- [_Salesforce Help_: WhatsApp Account Model Evolution (WAME) for Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.um_wa_wame_main.htm&type=5&language=en_US)