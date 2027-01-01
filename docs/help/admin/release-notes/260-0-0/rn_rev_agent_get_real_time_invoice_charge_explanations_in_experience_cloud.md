---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e278f1329c1dbe51e9c77a566eec1ed550686b6351bd1fbb542f1fdddf45921
title: Explain Invoice Charges Faster with Conversational AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_rev_agent_get_real_time_invoice_charge_explanations_in_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_rev_agent_get_real_time_invoice_charge_explanations_in_experience_cloud.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a8eb7405b4237eec20bacf461c04b29e638c87b2be5def5f3b57bd39bd3dbd7
description: Clarify invoice charges and answer basic questions related to billing through the Billing Service Assistant. Help your customers receive detailed charge breakdowns for ambiguous invoice line items, without needing to contact support.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Explain Invoice Charges Faster with Conversational AI

Clarify invoice charges and answer basic questions related to billing through the Billing Service Assistant. Help your customers receive detailed charge breakdowns for ambiguous invoice line items, without needing to contact support.

**Where:** This change applies to Lightning Experience and Experience Cloud in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud. It requires the Revenue Cloud Billing license, Einstein GPT, the Agentforce Service Agent add-on, the Flex Credits Metering add-on, and the Usage Management add-on.

**Who:** This feature is available to community users with access to the Billing Service Assistant template and these permission sets:

- Access Agentforce Default Agent
- Billing Experience Cloud User
- Billing Einstein Experience Cloud User
- Prompt Template User

**How:** From Setup, turn on Einstein and Agentforce. Create an agent by using the Billing Service Assistant template and activate it. Configure the assistant for your Experience Cloud site and expose it through Embedded Messaging. Assign the required permission sets to community users. Users can then interact with the assistant to request explanations of invoice charges directly from the chat interface.