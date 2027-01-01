---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ceeb180b3c9f756c117995eb582686e34e70c4436459806bd2bc917a386bb75
title: Agent Action Metering Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/aif_metering.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.aif_metering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b5abb6e01e7ceea249c6173b3800b6b51020a382cb6c8598eaa260ea78f3fc6
description: Agent Actions are calls made by a registered third-party agent to the Salesforce Platform, whether directly or over Model Context Protocol (MCP). Some agent actions are metered and other unmetered, meaning they won't use your allowance or Flex Credits.
products:
  - Platform
release: "264"
---
# Agent Action Metering Rules

Agent Actions are calls made by a registered third-party agent to the Salesforce Platform, whether directly or over Model Context Protocol (MCP). Some agent actions are metered and other unmetered, meaning they won't use your allowance or Flex Credits.

## Unmetered Agent Actions

This is the current list of unmetered actions.

- **Pre-Production Org**s: Agent Actions in Developer Edition, scratch, and sandbox orgs aren’t metered, so you can build, test, and support your agent without drawing down credits.
- **Built-In Support Functions:** Operations that support an agent without performing work in your org are unmetered, including:
    - The **Discover**, **Describe**, and **Display** tools on the Salesforce MCP Server
    - OAuth and identity endpoints
    - Metadata API **Deploy** status checks
- **Handoffs to Salesforce Agents:** When your agent routes a request to a Salesforce agent, like Agentforce Coworker, the handoff itself isn't counted as an Agent Action. The Salesforce agent already understands your org's configuration and operates within its security guardrails. Actions taken by that agent are billed under that agent's existing meters.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce may unmeter more endpoints and operations as its products and services evolve.

## Metering Guidance

Follow these questions to determine if your Agent Action is metered or unmetered.

- **In a pre-production org?** If the action runs in a Developer Edition, scratch, or sandbox org, it's unmetered.
- **Uses a special built-in function?** If the action is a **Discover**, **Describe**, or **Display** tool on the Salesforce MCP Server, an OAuth or identity call, or a Metadata API Deploy status check, it's unmetered.
- **Routed to a Salesforce agent?** If the action hands a request to a Salesforce agent, such as Agentforce or Coworker, it's unmetered. The Salesforce agent's actions are billed on that agent's own meters.
- **Charged through its own meter?** If you already pay for the capability through its own meter, such as Data 360 or Message Credits in Marketing Cloud, the action is Standard.
- **Reads or changes org configuration?** If the action reads or changes org configuration, it's Standard.
- **Reads data in a single request?** If the action reads data in one request, it's Standard.
- **Writes data in a single request, with no downstream Apex trigger or record-triggered Flow?** If so, the action is Standard.
- **Returns an error?** The tier depends on the cause.

Anything else is Advanced and therefore, metered.

![An 8 question workflow that determines if action is unmetered or if it's standard or advanced.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/agent-action-metering-flow.jpg)

#### See Also

- [_Salesforce Help_: Understand Third-Party Agents](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_third_party_agents.htm&language=en_US)
- [_Salesforce Help_: How Third-Party Agents Are Metered](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_meter_third_party_agents.htm&language=en_US)