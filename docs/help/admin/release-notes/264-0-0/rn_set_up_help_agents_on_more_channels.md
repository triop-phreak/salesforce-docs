---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db4af5a4d6f561315a2d3fa7decc008b906916c4c34863826deac38c7072b3b4
title: Set Up Help Agents on More Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_set_up_help_agents_on_more_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_set_up_help_agents_on_more_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b846c13aade31a0ee3b3f23337ac7546a15c5b06f86cfff95c969886d68a09c6
description: Spin up a new Agentic Portal instead of deploying only to sites you've already created, or deploy a Help Agent to Experience Cloud sites that require customer login. For Voice, attach a Help Agent to an existing Salesforce native Voice channel, or provision a new Salesforce-managed phone number for US and Canada and attach a Help Agent to that number.
products:
  - Cross Cloud
release: "264"
---
# Set Up Help Agents on More Channels

Spin up a new Agentic Portal instead of deploying only to sites you've already created, or deploy a Help Agent to Experience Cloud sites that require customer login. For Voice, attach a Help Agent to an existing Salesforce native Voice channel, or provision a new Salesforce-managed phone number for US and Canada and attach a Help Agent to that number.

**Where:** This change applies to Service Cloud, Experience Cloud, and Service Cloud Voice accessed through Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions. Service Cloud Voice requires an add-on license. Provisioning a Salesforce-managed phone number requires your org's Voice-number provisioning entitlement and an org on API version 68 or later.

**Who:** In addition to the permissions required to set up a Help Agent, you need Create and Set Up Experience Cloud Sites to spin up a portal, Manage Experiences to deploy on a customer-login Experience Cloud site, and Manage Service Cloud Voice to attach or provision a Voice channel.

**Why:** Deploy Help Agents faster and to more customer touchpoints without leaving your AI coding environment. Signed-in customers on login-required sites, callers on Voice channels, and guests on a brand-new portal can all get Self-Service help, and you can reuse existing queues instead of managing one per Help Agent.

**How:** Use the service-helpagent-coordinate skill in your AI coding environment, connected to the Salesforce Hosted MCP Server, to configure and deploy these Help Agent options. You can also attach a Help Agent to an existing Enhanced Messaging channel such as Enhanced Chat, WhatsApp, SMS, or Apple Messages for Business, or route escalations to a queue your team already uses rather than creating a new queue for every Help Agent.

#### See Also

- [_Salesforce Skills GitHub repo_: Salesforce Skills repository](https://github.com/forcedotcom/sf-skills/tree/main/skills/service-helpagent-coordinate)
- [_Salesforce Help_: Set Up a Help Agent in One Guided Workflow](https://help.salesforce.com/s/articleView?id=release-notes.rn_set_up_a_help_agent_in_one_guided_workflow.htm&language=en_US)