---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3668cd65d3ca4b6be44c335e7cfdcbb6f03c39199824e7f651d013578fc52e1e
title: MCP Connector 0.1.0-BETA
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mcp-connector/0.1/index.md
canonical_url: https://docs.mulesoft.com/mcp-connector/0.1/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a6efc7786f825552c76537d0df678eced013a71d00bc0eca7ba66074c72b1bc8
description: MuleSoft Documentation Site
products:
  - MCP Connector
release: "0.1"
latest: false
---
---
product: MCP Connector
version: 0.1
---

# MCP Connector 0.1.0-BETA

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for MCP (MCP Connector) uses the Model Context Protocol (MCP) to enable AI
clients that support MCP to invoke and interact with APIs, connectors, and apps.

> [!NOTE] MCP Connector is a beta connector that is subject to the Beta Services Terms at
> [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified
> Pilot Agreement if executed by Customer, and the Non-GA Gen AI and Non-GA Credit Consumption terms
> in the
> [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992).
> Use of this beta connector with external systems or services consumes
> [Mule messages](https://docs.mulesoft.com/usage-home/usage-metrics) and is at the Customer’s sole discretion.

Use MCP Connector to connect LLM applications with your APIs. APIs with complex endpoints can be
exposed as simpler, more atomic tools or resources that are better suited for agentic clients. The
key is to decide on what is straightforward, repeatable, and optimal for agent actions, and start
there.

MCP is an open protocol that enables seamless integration between LLM applications and external
data, services, and tools. MCP is a new standard allowing LLM and agent applications to communicate
with each other (and with preexisting systems) in a consistent way.

The MCP protocol:

- Enhances AI precision by supplying AI with relevant information, leading to more accurate
  responses.

- Empowers AI to manage intricate tasks that require access to external data or services.

- Promotes interoperability between AI models and external systems, simplifying integration into
  workflows.

MCP Connector:

- Makes Mule applications, connectors, and custom APIs available to AI clients, such as Claude,
  Cursor, and Windsurf, that support MCP. This enables you to rapidly and seamlessly build an
  agentic interface to expose Mule APIs to these clients.

- Enables you to write Mule apps that can act as both an MCP server and a client. The resulting Mule
  MCP server runs inside of Mule, which means you don’t need to configure your own hosting
  environment. Mule has your agentic needs covered end-to-end.

  - Acting as an MCP server, MuleSoft allows AI clients to leverage existing API-led investments,
    legacy systems, and SaaS applications that don’t natively support MCP.

  - Acting as an MCP client, MuleSoft makes it possible to build integrations and orchestrations in
    which Agents are just another system in the choreography.

- Enables you to introduce AI agents into your existing Enterprise ecosystem using Mule as the
  orchestration layer. This makes the capabilities of your Mule APIs and applications available to a
  growing ecosystem of AI agents.

For information about compatibility and fixed issues, see the MCP Connector Release Notes.

## Before You Begin

To use this connector, you must be familiar with:

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- How to create a Mule app using Anypoint Code Builder or Anypoint Studio

Before creating an app, you must have:

- Java 17

- Apache Maven

- Anypoint Platform

- Credentials to connect with the target resource

- The latest versions of Anypoint Code Builder or Anypoint Studio

## Common Use Cases for the Connector

These are some common use cases for the connector:

- Customer Service

  Use AI agents to help human agents to be more efficient by handling time-intensive tasks like
  reviewing case histories, analyzing reported issues, and retrieving relevant information.

- Sales

  Improve sales teams' success by accelerating prospect research, generating customized collateral,
  and preparing contracts.

- Marketing

  Empower marketing teams with AI-driven support for drafting social media content, conducting
  market research, and analyzing campaign performance.

## Connection Types

- SSE Client

  Enables MCP Connector to establish a persistent, one-way (server-sent) connection to an MCP server
  using the Server-Sent Events (SSE) standard. This type of connection allows the MCP server to push
  real-time updates and messages to the client without the need for the client to constantly poll
  for new information.

- SSE Server

  Exposes the MCP server using the Server-Sent Events (SSE) transport. This allows MCP clients to
  establish persistent, one-way connections to this server to receive real-time updates and
  messages.

## Next Step

After you complete the prerequisites, you’re ready to create an app and configure the connector
using [Anypoint Studio](https://docs.mulesoft.com/mcp-connector/0.1/mcp-connector-studio) or [Anypoint Code Builder](https://docs.mulesoft.com/mcp-connector/0.1/mcp-connector-acb).

## See Also

- [Anypoint Connectors Overview](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Using Anypoint Code Builder to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-acb)

- [Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [MCP Connector Reference](https://docs.mulesoft.com/mcp-connector/0.1/mcp-connector-reference)

- [MuleSoft MCP Support: Get Started With Model Context Protocol](https://blogs.mulesoft.com/news/model-context-protocol/)

- [Model Context Protocol](https://modelcontextprotocol.io/docs/getting-started/intro)

- [Salesforce Help](https://help.salesforce.com)
