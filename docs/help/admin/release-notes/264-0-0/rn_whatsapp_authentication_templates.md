---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7ca81822de268101018fd9c8970c99132ac51269ee1e43d4a1229373d170e0b
title: Verify Customer Identity on WhatsApp with Authentication Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_whatsapp_authentication_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_whatsapp_authentication_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: deb5a48ad10ac28a754d8c2e4983651d1d49c8d668b1ada20bd0b14df9621adc
description: Create authentication templates in the Salesforce Messaging Component Builder to send one-time verification codes to customers on WhatsApp. Each template includes a preset verification code message, an optional security disclaimer, an optional expiration warning, and a Copy Code button. Use the Request Phone Number button to collect a customer's phone number when one isn't on file before sending the authentication code. Templates sync between Salesforce and your WhatsApp Business Account (WABA) and work on both UCP and Enhanced WhatsApp channels.
products:
  - Cross Cloud
release: "264"
---
# Verify Customer Identity on WhatsApp with Authentication Templates

Create authentication templates in the Salesforce Messaging Component Builder to send one-time verification codes to customers on WhatsApp. Each template includes a preset verification code message, an optional security disclaimer, an optional expiration warning, and a Copy Code button. Use the Request Phone Number button to collect a customer's phone number when one isn't on file before sending the authentication code. Templates sync between Salesforce and your WhatsApp Business Account (WABA) and work on both UCP and Enhanced WhatsApp channels.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Digital Engagement add-on.

**Why:** Authentication templates support secure customer verification across key touchpoints:

- Agents send verification codes during checkout, login, or appointment confirmation without leaving the messaging conversation.
- Bots and Agentforce handle authentication flows automatically through Flow Builder, reducing agent workload while maintaining security.
- For privacy, agents, bots, and Agentforce see only the template name in their message preview—not the verification code content.

**How:** In Setup, go to the Messaging Components page and create a notification component. Click **Add Format**, select **External Template**, and link it to your WhatsApp Business Account. Select the **Authentication** template type. Configure the preset verification code text, add an optional security disclaimer and expiration warning, and select a **Copy Code** button. To collect a customer's phone number before sending the code, add a **Request Phone Number** button. Submit the template to Meta for approval before activating the component. To send authentication templates through automated flows, configure the Send Conversation Messages flow action and select an approved authentication template.

#### See Also

- [_Salesforce Help_: Create WhatsApp Authentication Templates](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_authentication_templates.htm&type=5&language=en_US)