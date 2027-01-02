---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 853b0c4d848285c0417dc0c21cbcde8a66a67d1968a242b8acfae0ca7e1547ae
title: Anypoint Exchange Overview
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/exchange/index.md
canonical_url: https://docs.mulesoft.com/exchange/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: efc18038e596099c1c9eab5dfb45ac0349813bf15a9c5a2447f7b7e7e91ce3f1
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
---
product: Exchange
---

# Anypoint Exchange Overview

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Exchange is a curated catalog of reusable assets. See [Asset Types](https://docs.mulesoft.com/exchange/asset-types) for more
information about each type of asset that’s supported. You can catalog (publish), share, discover,
learn about, and reuse assets within your organization of developers to facilitate collaboration,
boost productivity, and promote standards.

![Exchange catalog showing assets provided by MuleSoft](/mulesoft/current/en-us/exchange/_images/exchange-landing-page.png)

Use Exchange to discover, share, and incorporate assets and resources into your applications, and
view asset usage and engagement metrics. You can create developer portals, view and test APIs,
simulate sending data to APIs by using the mocking service, and create assets.

Exchange assets are accessible from many places, such as Anypoint Studio (connectors, templates, and
examples), API Manager (APIs, API groups, and policies), or Runtime Manager (applications). You can
publish assets from agent network projects such as agents, brokers, and MCP servers, as well as APIs
from Anypoint Code Builder and Design Center to Exchange.

## MuleSoft Assets

Assets in the **Provided by MuleSoft** organization are created by MuleSoft and its partners and
certified by MuleSoft. These assets are publicly available to all customers.

Exchange automatically discovers, translates, and publishes publicly hosted MCP servers from the
[official MCP registry](https://registry.modelcontextprotocol.io/) into **Provided by MuleSoft**.
Exchange labels these assets as **Publicly Available**. Find the assets using the
**provider-managed** tag. These assets are maintained by their original providers, not by MuleSoft.
When you create an instance from publicly available assets, the instance is created within your
private organization in Exchange and managed like any other instance in API Manager. You can also
request access to running instances from publicly available assets.

However, assets that are created by an organization other than **Provided by MuleSoft** and
published in that organization’s instance of Exchange are private and not visible outside that
organization. Customers are responsible for any private assets they publish within their Exchange
instance.

## Agent Fabric Assets

Agent Fabric is an enterprise platform for discovering, orchestrating, governing, and observing AI
agents and tools. It serves as a central control plane and registry for agent assets in Anypoint
Exchange. The registry contains AI assets, including agents, Large Language Models (LLMs), and Model
Context Protocol (MCP) servers. Find these assets on the **Agents & Tools** tab. For more
information, see [Learn About Agent Fabric](https://docs.mulesoft.com/agent-fabric/learning-map-agent-fabric). Verified
agents show a verified badge if they are registered and verified via GoDaddy Agent Naming Service
(ANS) in API Manager, which also appears on the agent details page and in the **Instances** list.

![Exchange catalog showing assets in Agents & Tools](/mulesoft/current/en-us/exchange/_images/ex-agents-and-tools.png)

You create agent network projects in Anypoint Code Builder to define, validate, and publish brokers,
LLMs, and MCP servers to allow agents to use the assets in your Agent Fabric. Anypoint Code Builder
publishes agent network projects and their associated assets to Exchange. Exchange tags them as
**brokers** for identification. See
[Build Agent Networks for Agent Fabric](https://docs.mulesoft.com/agent-network/latest/agent-network-overview).

AI assets are added to the registry via these methods:

- [Registering them manually](https://docs.mulesoft.com/exchange/to-create-an-asset).

  Manually create and publish assets directly in Exchange. For MCPs, enter an MCP server URL or load
  a schema from a file.

- [Discovering and cataloging external agents using scanners](https://docs.mulesoft.com/exchange/discovering-and-importing-external-agents).

  Discover and catalog agents from external providers into Exchange using scanners.

- [Importing Agentforce agents from Settings](https://docs.mulesoft.com/exchange/importing-agentforce-agents)

  Import Agentforce agents from Salesforce into Exchange from Settings.

- [Creating agent network projects in Anypoint Code Builder and publishing them to Exchange](https://docs.mulesoft.com/agent-network/latest/agent-network-overview).

  Use Anypoint Code Builder to create agent network projects that define, validate, and publish
  brokers, agents, large language models (LLMs), and MCP servers. Anypoint Code Builder publishes
  agent network projects and their associated assets to the agent registry in Exchange with a
  **Broker** label.

## Anypoint Exchange Spotlight Video

Watch the Anypoint Exchange Product Spotlight video to see a quick overview of Exchange.

![](https://play.vidyard.com/AMb7MEyBVUxwpJWvaSCEWH.jpg)

## View Assets by Business Group

A system administrator groups individuals within an organization into business groups. Each group
has its own Exchange assets.

To view the business groups, log in to Anypoint Platform and click a group name from the taskbar:

![List of business groups](/mulesoft/current/en-us/exchange/_images/ex2-biz-groups.png)

An Exchange administrator sets the groups that this menu displays for each user.

If you can’t find an asset in the current business group scopes, search in other scopes. In the
navigation menu, click **All assets** (assets provided by MuleSoft and your own root organization),
**Provided by MuleSoft**, or a business group scope.

## Get Started

You can get started either by searching for an existing asset or creating a new one.

1.  From [Exchange](https://anypoint.mulesoft.com/exchange/), either search by asset type or enter
    the name of a known asset in the **Search assets** field.

2.  Select an asset from the search results view.

3.  Review the description of the asset.

To create assets, log in to Exchange, then see [Workflow: Publish Assets](https://docs.mulesoft.com/exchange/workflow-sharing-assets)
for more information.

## Test APIs

You can test APIs using the mocking service.

1.  Click the **All Types** filter, select the REST APIs option, and click **Apply**.

2.  Click the asset and notice how the API functions appear in the left navigation bar.

3.  Click a function and more information appears. At the right side of the screen, you can test the
    API by entering sample values to send to the API and get responses from the API.

## Language Support

Using multiple languages with Unicode is supported fully throughout Exchange and in all metadata
fields, including asset names, descriptions, markdown pages, categories, tags, and reviews.

## Anypoint Exchange on Control Planes

All features of Anypoint Exchange are supported Canada, Brazil, Japan, India, Australia, United
Kingdom, and MuleSoft Government Cloud Plus control planes with these exceptions:

- Amazon CloudFront isn’t configured on control planes.

  To download files from Canada, Brazil, Japan, India, Australia, United Kingdom, or MuleSoft
  Government Cloud Plus control planes, use these URLs:

  - Canada S3 Bucket URL:
    https://exchange-asset-manager-d1937357035a847d2ec3.s3.ca-central-1.amazonaws.com

  - Brazil S3 Bucket URL:
    https://exchange-asset-manager-92e0982b8ff2fad7e802.s3.sa-east-1.amazonaws.com

  - Japan S3 Bucket URL:
    https://exchange-asset-manager-bf62561aafed7e20740f.s3.ap-northeast-1.amazonaws.com

  - India S3 Bucket URL:
    https://exchange-asset-manager-a2e86fbaee6d85765a10.s3.ap-south-1.amazonaws.com

  - Australia S3 Bucket URL:
    https://exchange-asset-manager-1fe7d550c2397312a1b5.s3.ap-southeast-2.amazonaws.com

  - United Kingdom S3 Bucket URL:
    https://exchange-asset-manager-2d14a46096b613e686dd.s3.eu-west-2.amazonaws.com/

  - MuleSoft Government Cloud Plus S3 Bucket URL:
    https://exchange-asset-manager-ad5887e20ade1fc0e913.s3-fips.us-gov-east-1.amazonaws.com

## See Also

- [Discovering and Importing External Agents With Scanners](https://docs.mulesoft.com/exchange/discovering-and-importing-external-agents)

- [Learn About Agent Fabric](https://docs.mulesoft.com/agent-fabric/learning-map-agent-fabric)

- [Build Agent Networks for Agent Fabric](https://docs.mulesoft.com/agent-network/latest/agent-network-overview)

- [Anypoint Exchange Release Notes](https://docs.mulesoft.com/release-notes/exchange/anypoint-exchange-release-notes)

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)

- [Salesforce Help](https://help.salesforce.com)
