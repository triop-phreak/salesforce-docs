---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9095e148dc484a8373f5b1b140706ea5136b40d327d32f7fa6e74e669317164d
title: Add a Help Agent to an SMS and a WhatsApp Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_service_sms_whatsapp.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_service_sms_whatsapp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e725c60db2bc959a7cf37f3dcc3c4cf52369b3fe2ed9b5c79a65aa70f32e6a7
description: Add a Help Agent to existing provisioned SMS and WhatsApp channels using the same quick setup process for web chat, help portals, and voice. You can attach an existing provisioned channel, or add a new number and attach the agent to immediately route customer conversations. Escalations follow your selected flow or default to the standard escalation flow if none is specified.
products:
  - Cross Cloud
release: "264"
---
# Add a Help Agent to an SMS and a WhatsApp Channel

Add a Help Agent to existing provisioned SMS and WhatsApp channels using the same quick setup process for web chat, help portals, and voice. You can attach an existing provisioned channel, or add a new number and attach the agent to immediately route customer conversations. Escalations follow your selected flow or default to the standard escalation flow if none is specified.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Einstein for Service, Agentforce for Service, and Agentforce 1 editions. The Help Agent add-on license is required. Using WhatsApp requires the Salesforce Message Credits - WhatsApp license, and using SMS requires the Salesforce Message Credits - SMS license.

**How:** On the Add to Channels page, find the **SMS** or **WhatsApp** section and click **Manage**. Click **Attach Agent**, choose an escalation flow, enter your escalation message, and click **Continue**. If your desired number isn't listed, click **Add New Number** to complete the channel setup.

![Add to Channels page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/help_agent_guided_config_add_to_channels.png)

#### See Also

- [_Salesforce Help_: Build a Help Agent in Minutes with Quick Service Agent Configuration](https://help.salesforce.com/s/articleView?id=service.service_agent_quick_configuration.htm&language=en_US)