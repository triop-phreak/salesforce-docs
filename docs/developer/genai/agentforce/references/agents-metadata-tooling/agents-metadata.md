---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce3b2e9756650cedd1caca9383c23a1c19d64c9e2e180693b35097b50456602c
title: Agentforce Metadata Types (v68 and Later)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/references/agents-metadata-tooling/agents-metadata.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/references/agents-metadata-tooling/agents-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43e249e590b1e00292ac3fec22b8ce7d699f7d309deb0afa43d8fb57c33abb69
products:
  - Agentforce
---
# Agentforce Metadata Types (v68 and Later)

To manage agents, agent actions, and subagents, use the [Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm).

**important:** Agent metadata changed in v68. To learn more, see [Move an Agent to a New Org](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-deploy-metadata.html).

![Agent metadata hierarchy](https://developer.salesforce.com/docs/media/bot-agent-metadata68.png '{"class": "image-lg"}')

## Metadata Types

- [AiAuthoringBundle](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_aiauthoringbundle.htm): Represents an AI authoring bundle, which contains the blueprint of an agent. For example, an AI authoring bundle for an Agentforce agent contains:
  - An [Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html) file, stored in `<bundle-api-name>.agent`
  - A Metadata API XML file, stored in `<bundle-api-name>.bundle-meta.xml`
- [AiAgentDefinition](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_AiAgentDefinition.htm): Represents the definition of an Agentforce agent, including its type, context variables, and conversation settings.
- [AiAgentDefinitionVersion](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_AiAgentDefinitionVersion.htm): Represents a version of an Agentforce agent definition, including its dialogs, conversation variables, planner configuration, and behavior settings.
- [GenAiFunction](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_genaifunction.htm): Represents an action that you can add to agents.
- [GenAiPlugin](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_genaiplugin.htm): Represents an agent's subagent.

## Metadata Types No Longer Used in Agentforce Agents

In v68 and later releases, these metadata types are no longer used to represent Agentforce agents:

- [Bot](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_bot.htm) and [BotVersion](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_botversion.htm): Used only by Einstein Bots, not by Agentforce agents.
- [GenAiPlannerBundle](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_genaiplannerbundle.htm): Doesn't exist in v68 and later releases.

## See Also

- [Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx.html): Manage agents by using pro-code tools.
- [Move an Agent to a New Org](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-deploy-metadata.html): Use Salesforce DX and agent metadata to move your agent to a new org.
