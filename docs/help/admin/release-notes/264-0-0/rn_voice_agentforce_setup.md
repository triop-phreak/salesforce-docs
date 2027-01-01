---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6d246d297f5aa6562dd343e2ea8bbf6519d5f25a865e898862d744ba13d86cd
title: Use Setup with Agentforce to Manage Contact Center Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_voice_agentforce_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_agentforce_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cec66880c1ed60a70424de7fbbfe345fd08f9adec9a4081cea6f86cfb78a2d2a
description: Using Setup with Agentforce, chat with an AI agent to add or remove users from your contact center and set up any quick connect configurations. Instead of navigating through multiple Setup menus, prompt the agent to describe what you need and accomplish your tasks without excessive clicks.
products:
  - Cross Cloud
release: "264"
---
# Use Setup with Agentforce to Manage Contact Center Users

Using Setup with Agentforce, chat with an AI agent to add or remove users from your contact center and set up any quick connect configurations. Instead of navigating through multiple Setup menus, prompt the agent to describe what you need and accomplish your tasks without excessive clicks.

**Where:** This change is available in Salesforce orgs with these [telephony models](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&type=5&language=en_US).

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect (also available for Voice manually integrated with your Amazon Connect instance)

[View supported editions for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&type=5&language=en_US)

**Who:** To use Setup with Agentforce, purchase the EinsteinGPTPlatformAddOn and AgentforceBuilderAddon licenses for your account. Additionally, assign the OrgPermissions.AgentforceSetupV2 org permission set and the Use Setup with Agentforce user permission set to enable the feature.

**How:** To configure your agent, go to the Einstein Generative AI page in Setup and turn on Einstein Generative AI. Next, go to the Agentforce Agents page and turn on Agentforce. Finally, turn on Setup with Agentforce (Beta) and follow the on-screen instructions.

#### See Also

- [_Salesforce Help_: Manage Contact Center Users with Setup with Agentforce (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=service.voice_setup_manage_users_ai.htm&language=en_US)
- [_Salesforce Help_: Setup with Agentforce (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US)