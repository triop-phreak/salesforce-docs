---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f102c5514c5cfb05062685d201f98f54c2a694096f3ea58304a321b4bc66485c
title: Create an Agent Without Using Agent Script (Legacy)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/agent-dx-create-agent.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-create-agent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab3308833e4bb39b13be2296a10b605fd821a329a15718e606c63d16f48b81dc
products:
  - Agentforce
---
# Create an Agent Without Using Agent Script (Legacy)

**warning:** This section describes the process of creating agents _directly_ from an agent spec YAML file, rather than creating agents that use Agent Script as their blueprint. We don't recommend that you use this legacy workflow anymore to create an agent. Instead, we recommend that you author agents that use the Agent Script language, which is the next-gen way of creating agents. See [Author an Agent with Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-author-agent.md).

Creating an agent directly with Agentforce DX is a two-step process; each step uses a Salesforce CLI command:

1. `agent generate agent-spec`: [Generate an agent spec file](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-generate-agent-spec.md) in your Salesforce DX project. An agent spec is a YAML file that contains information about the agent.
2. `agent create`: [Create the agent](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-create-agent-spec.md) in your development org, such as your sandbox. The create command takes the agent spec file as input. The command syncs the metadata back to your DX project.

After running these two commands, the resulting agent is basic. It’s more a _scaffold_ of an agent rather than a finished one. As with all software development, you then go through an iterative process to create a complete agent that you can activate for your users. Agentforce DX gets you started on this journey.

## See Also

- [_Trailhead_: Agentforce Basics](https://trailhead.salesforce.com/content/learn/modules/einstein-copilot-basics)
- [_Salesforce CLI Command Reference_: agent Commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_agent_commands_unified.htm)
- [_Salesforce Help_: Design and Implement Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm)
