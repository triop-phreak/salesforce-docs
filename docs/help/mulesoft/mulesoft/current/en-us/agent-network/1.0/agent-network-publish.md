---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b33c6b53fee6874272dcf074b80445647b0fa330acb9840651e60e0d430083e0
title: Publish Agent Network Assets
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-network/1.0/agent-network-publish.md
canonical_url: https://docs.mulesoft.com/agent-network/1.0/agent-network-publish
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f84667bf8316f076831a25b1dca8c6c0eb37ec55d180fff5e54cd7d7a2d2ec57
description: MuleSoft Documentation Site
products:
  - Build Agent Networks
release: "1.0"
latest: false
---
---
product: Build Agent Networks
version: 1.0
---

# Publish Agent Network Assets

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Build and publish your agent network project as Anypoint Exchange assets. When you publish, an asset
is created for each broker, agent, and MCP server that’s in your agent network. The asset ID is the
value of the `name` key in `agent-network.yaml`.

For example, suppose you have an agent name of `badging-agent` in `agent-network.yaml`. After it’s
published, the Exchange `assetId` is `badging-agent`.

## Before You Begin

Make sure you review the [prerequisites](https://docs.mulesoft.com/agent-network/1.0/agent-network-get-started#before-you-begin).

If you want to publish your project assets to a different business group, update the relevant
`groupId` in `exchange.json`.

> [!IMPORTANT] Agent networks use an automatic versioning system for Anypoint Exchange assets. If
> you make changes to your existing agent network project assets and re-publish them, Exchange
> triggers a major semantic version upgrade (for example, 1.x.x to 2.x.x).

## Publish Your Network Using MuleSoft Vibes

MuleSoft Vibes can help you publish your agent network specification to Anypoint Exchange. For more
information, see
[Creating API Specs with MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/vibes-api-ai-create-spec).

1.  In the Anypoint Code Builder activity bar, click the agent icon
    ![](/mulesoft/current/en-us/agent-network/1.0/_images/af-acb-dev-agent-icon.png).

2.  Tell the agent that you want to publish your agent network. MuleSoft Vibes does the rest.

To get started, try one of these suggested messages.

- Publish my Employee Onboarding project.

- Publish my agent network project version 1.0.0.

- Publish the hello-world-network project to Exchange.

- Publish agent network project at /path/to/project with version 2.1.0.

## Publish Your Network Using Anypoint Code Builder

1.  If you’re not logged in already, log in to your Anypoint Platform account.

2.  In your Anypoint Code Builder project, choose one of the following:

3.  In Explorer, right-click a project file and select **Publish Agent Network Assets**.

4.  In the Command Palette, run this command: **MuleSoft: Publish Agent Network Assets**.

5.  In **Publish Agent Network Project Assets**, enter a version for the project and review the
    project metadata. If you want to publish project assets to a different business group, update
    the `groupId` in `exchange.json`.

6.  Select **Publish**.

7.  Your agents, MCP servers, and LLM provider definitions are published to Exchange. An Exchange
    asset is created for each element in your agent network.

Next, discover your agent network assets in **Agents & Tools** in Exchange to get a comprehensive
view of your integration, including agent and MCP server assets. Exchange automatically tags brokers
for easy identification.

## Publish a Network Using the Anypoint CLI

If you run operations within a CI/CD environment, you can use Anypoint CLI’s plugin to set up,
create, build, publish, and deploy agent networks. For more information, see
[Build Agent Networks in a CI/CD Environment](https://docs.mulesoft.com/agent-network/1.0/agent-network-build-ci-cd-environment).

## See Also

- [Deploy Agent Network Instances](https://docs.mulesoft.com/agent-network/1.0/agent-network-deploy-targets)
