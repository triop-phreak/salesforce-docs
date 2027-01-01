---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2532cde725847dcf99994ca9a3330d1ae51a363958e841c97f51c2229cb903ca
title: Help Agent Access to Your Data and Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/help_agent_data_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.help_agent_data_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba2eaf79ebcea2cc13bec5cac9422ddba38d690c296829efdbf20df283631e44
description: When you create a Help Agent, Salesforce automatically creates a dedicated user record just for that agent. To respect your org's sharing model, the agent operates as this user. The agent can view or interact only with the Salesforce data that the dedicated user is authorized to access.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Help Agent Access to Your Data and Features

When you create a Help Agent, Salesforce automatically creates a dedicated user record just for that agent. To respect your org's sharing model, the agent operates as this user. The agent can view or interact only with the Salesforce data that the dedicated user is authorized to access.

Salesforce assigns the AgentforceServiceAgentUserPSG permission set group to the user, which gives the agent the access it needs to run subagents and actions, use Data Cloud and generative AI features, and follow your org's data governance rules. Because the user is created and applied to the agent behind the scenes, there's nothing to configure for it in the guided setup. To review or adjust its access later, manage it like any other user in Setup under Users.

#### See Also

- [Configure Service Agent Access](https://help.salesforce.com/s/articleView?id=ai.agent_user.htm&type=5&language=en_US)