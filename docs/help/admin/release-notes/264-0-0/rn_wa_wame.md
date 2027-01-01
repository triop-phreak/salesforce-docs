---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48ba618ad9564ae8347c7ce5e53c9cb4a6882956e2e2117158fd26313c218af4
title: Share a WhatsApp Number Across Providers with Meta's Account Model Evolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_wa_wame.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_wa_wame.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de942dc046d5f695d34128f8a05b2d04f3a55b8fe8bda1a3f40b90677cdd058f
description: Meta's WhatsApp Account Model Evolution (WAME) separates business phone numbers from partner-specific templates and billing. One WhatsApp number can serve multiple business solution providers (BSPs), each with its own template library and billing. Meta migrates existing accounts automatically, so your WhatsApp messaging keeps working with no reconfiguration or additional license.
products:
  - Cross Cloud
release: "264"
---
# Share a WhatsApp Number Across Providers with Meta's Account Model Evolution

Meta's WhatsApp Account Model Evolution (WAME) separates business phone numbers from partner-specific templates and billing. One WhatsApp number can serve multiple business solution providers (BSPs), each with its own template library and billing. Meta migrates existing accounts automatically, so your WhatsApp messaging keeps working with no reconfiguration or additional license.

**Where:** This change applies to Lightning Experience in Salesforce Enterprise and Unlimited Editions for Service Cloud editions.

**When:** This change is available from Meta to all customers by October 2026.

**Why:** When your WhatsApp number is shared with another provider, conversation routing determines which partner receives each inbound message. Assign Salesforce as the primary partner in Meta to receive and own conversations for the message categories that Salesforce handles.

Be aware of these limitations:

- Salesforce supports only the primary provider role. Standby partner, escalation partner, and AI conversation summary are not supported.
- Salesforce doesn't pass a conversation to another provider or accept one passed to it.
- Each BSP manages opt-out processing independently. An end user who opts out through one provider can still receive messages from another. To mitigate this risk, use a single BSP or manually align consent across providers.
- You can't use Unified Conversation Platform (UCP) together with Enhanced WhatsApp on the same phone number.

**How:** No setup is required for backward compatibility. Meta handles the account migration automatically. To use conversation routing on a shared number, add Salesforce as a partner through Embedded Signup in Meta. Set Salesforce as the primary provider for each message category that Salesforce handles. Don't add Salesforce to the partners with conversation access (standby), and don't designate Salesforce as the escalation partner.

#### See Also

- [_Salesforce Help_: WhatsApp Account Model Evolution (WAME)](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_wame.htm&type=5&language=en_US)
- [_Salesforce Help_: WhatsApp Account Model Evolution (WAME) for Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.um_wa_wame_main.htm&type=5&language=en_US)