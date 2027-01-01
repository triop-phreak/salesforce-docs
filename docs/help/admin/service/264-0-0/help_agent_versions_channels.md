---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08e8632d5d174d15d46d5429429279e64bed184c1a39cc0e9ee1ad9d3e856fc1
title: Help Agent Versions and Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/help_agent_versions_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.help_agent_versions_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d359bb8d572dfccd3de323828abdea50076725deee6150b2f8caddcadbcd5cb9
description: When you create a Help Agent, Salesforce tracks your changes using versions. Understanding what is and isn't version-controlled helps you make changes safely and plan deployments effectively.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Help Agent Versions and Channels

When you create a Help Agent, Salesforce tracks your changes using versions. Understanding what is and isn't version-controlled helps you make changes safely and plan deployments effectively.

## What a Version Contains

Each agent version stores the agent's configuration at a specific point in time, including:

- Grounding sources, such as knowledge articles and uploaded files
- Agent details, such as the agent name, instructions, and greeting message

When you update any of these settings, Salesforce creates a new version of the agent. Versioning lets you iterate on your agent's behavior or grounding without affecting the currently active, customer-facing version. Only one version can be active at a time.

The primary use case for creating a new version—rather than a new agent—is making incremental updates to an existing agent, such as refining its instructions or adjusting its grounding sources.

## How Channels Work Differently

Channels are assigned to the agent, not to a specific version. As a result, changes to an agent's channels—such as adding or removing a messaging channel—apply immediately to all versions of that agent, including the active version.

Keep this distinction in mind when planning channel changes:

- **To update channels:** Make the change on any version of the agent. The update applies across all versions.
- **To run different agent behaviors on different channels:** Create separate agents, not separate versions. Because all versions of an agent share the same channels, you can't use versions to A/B test different agent configurations across different channels. The same rule applies to escalation flows assigned to a channel. To change how escalated conversations are routed, see [Customize How to Transfer Escalated Conversations](https://help.salesforce.com/s/articleView?id=service.help_agent_default_settings.htm&release=264.0.0&type=5).