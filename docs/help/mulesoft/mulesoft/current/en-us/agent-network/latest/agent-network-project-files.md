---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0d2b72b296a0364d34e0a2fa234e789a726382de3684f8d29a46d45210595494
title: Agent Network 2.0 Project File Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-network/latest/agent-network-project-files.md
canonical_url: https://docs.mulesoft.com/agent-network/latest/agent-network-project-files
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d8ab11c6debb06e6862f6e4fb8fba4585e365a1baf2f847239aaae7401ae78dc
description: MuleSoft Documentation Site
products:
  - Build Agent Networks
release: "2.0"
latest: true
---
---
product: Build Agent Networks
version: 2.0
is-latest-version: true
---

# Agent Network 2.0 Project File Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

An agent network project defines a structured configuration for multi-agent systems, enabling
orchestration of AI agents with external services, tools, and inter-agent communication. This
project file format provides a declarative way to define agent capabilities, dependencies, and
service integrations.

An agent network project includes these files:

/my-agent-network-project ├── agent-network.yaml ├── exchange.json └── /brokers └── broker1.agent

- `exchange.json`: Contains asset metadata available in Anypoint Exchange after publishing your
  agent network assets.

- `agent-network.yaml`: Contains a registry section that defines Exchange assets used in your
  project and a context section that defines connections and policies for the project.

- `.agent` files: Contain broker and node definitions and configurations that enable multi-agent
  orchestration in your project.

For complete schema details, see:

- [Agent Network (2.0) YAML Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-yaml-reference)

- [Agent Script Reference](https://docs.mulesoft.com/agent-network/latest/agent-network-script-reference)

> [!NOTE] For a complete, working example you can use as a starting point for your own agent network
> project, see
> [Example: Build an IT Investigation Broker](https://docs.mulesoft.com/agent-network/latest/agent-network-example-it-investigation-broker). The
> example walks through a fully configured `agent-network.yaml`, `exchange.json`, and `/brokers`
> directory that you can adapt to your own project.
