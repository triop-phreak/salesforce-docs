---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dc4f6a4fb4da26068e5a7ad23a1443cce7d9827d5e263f84ad09b9012ba487ad
title: Anypoint Code Builder Components and Commands Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/acb-reference.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/acb-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fd523e2e9dbd5cee4014106116ac3f61e2b621353d42bbc93dfd745a7407067a
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Anypoint Code Builder Components and Commands Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In Anypoint Code Builder, use components to build your integrations and implementations:

- [Built-In Connectors](#builtin-connectors)

- [Core Processors](#core-processors)

Use MuleSoft commands from the Command Palette:

- [Command Reference](https://docs.mulesoft.com/anypoint-code-builder/ref-acb-commands)

Configure MuleSoft (**Mule**) settings, such as the EU or US cloud, and default Mule runtime and
Java versions:

- [MuleSoft Settings](https://docs.mulesoft.com/anypoint-code-builder/ref-mule-settings)

Configure Anypoint Code Builder proxy settings in Visual Studio Code (VS Code) to work with your
network settings:

- [Using a Proxy in Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/ref-proxy-settings)

Meet hardware, storage performance, and antivirus exclusion guidance for Anypoint Code Builder:

- [Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/ref-hardware-storage-requirements)

Understand how Maven settings files are identified and updated:

- [Maven Settings Files](https://docs.mulesoft.com/anypoint-code-builder/ref-acb-maven)

## Built-In Connectors

In Anypoint Code Builder, both integrations and implementations are Mule applications.

Anypoint connectors and modules are extensions to Mule runtime engine that process event data within
a Mule application. Connectors, unlike modules, also provide ways to connect to external systems or
services.

Built-in Anypoint connectors are available from the canvas and code editor for integration and
implementation projects. These connectors include:

- [Anypoint Connector for Agent2Agent (A2A) (Beta) (<a2a:/>)](https://docs.mulesoft.com/a2a-connector/latest/) (A2A
  Connector)

- [Anypoint Connector for Agentforce (<ms-agentforce:/>)](https://docs.mulesoft.com/agentforce-connector/latest/)
  (Agentforce Connector)

- [Anypoint Connector for Database (<db:/>)](https://docs.mulesoft.com/db-connector/latest/) (Database Connector)

- [Anypoint Connector for Einstein AI (<ms-einstein-ai:/>)](https://docs.mulesoft.com/einstein-ai-connector/latest/)
  (Einstein AI Connector)

- [Anypoint Connector for Email (<email:/>)](https://docs.mulesoft.com/email-connector/latest/) (Email Connector)

- [Anypoint Connector for File (<file:/>)](https://docs.mulesoft.com/file-connector/latest/) (File Connector)

- [Anypoint Connector for HTTP (<http:/>)](https://docs.mulesoft.com/http-connector/latest/) (HTTP Connector)

- [Java Module (<java:/>)](https://docs.mulesoft.com/java-module/latest/)

- [Anypoint Connector for MCP (MCP Connector) (<mcp:/>)](https://docs.mulesoft.com/mcp-connector/latest/)

- [Anypoint Connector for Salesforce (<salesforce:/>)](https://docs.mulesoft.com/salesforce-connector/latest/) (Salesforce
  Connector)

- [Anypoint Connector for Salesforce Data Cloud (<sdc:/>)](https://docs.mulesoft.com/salesforce-data-cloud-connector/latest/)
  (Salesforce Data Cloud Connector)

- [Anypoint Connector for Sockets (<sockets:/>)](https://docs.mulesoft.com/sockets-connector/latest/) (Sockets Connector)

- [Anypoint Connector for Workday (<workday:/>)](https://docs.mulesoft.com/workday-connector/latest/) (Workday Connector)

Connector XML tags start with a namespace followed by an operation, following the syntax
`namespace:operation`, such as `<db:select/>` for a Select operation in Anypoint Connector for
Database (Database Connector). For more information, see
[Using Anypoint Code Builder to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-acb).

Many other connectors are available from Anypoint Code Builder through Anypoint Exchange:

- US cloud (non-EU host): [Exchange (US)](https://anypoint.mulesoft.com/exchange/)

- EU cloud (EU host): [Exchange (EU)](https://eu1.anypoint.mulesoft.com/exchange/)

To find information about more connectors, see
[Anypoint Connectors Overview](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors), and
find documentation on all [Anypoint connectors and modules](https://docs.mulesoft.com/connectors/).

## Core Processors

Configure message and event processing in an integration application or API implementation. Core
processors (also called Mule components) run on the Mule runtime engine.

- [Async (<async/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-async)

- [Batch Job (<batch:job/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-batch)

- [Cache Scope (<ee:cache/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-cache)

- [Choice (<choice/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-choice)

- [Custom Event (<tracking:custom-event/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-custom-event)

- [Dynamic Evaluate (<ee:dynamic-evaluate/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-dynamic-evaluate)

- [Error Handler (<error-handler/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-error-handler)

  Includes On-Error Continue (`<on-error-continue/>`) and On-Error Propagate
  (`<on-error-propagate/>`)

- [First Successful (<first-successful/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-first-successful)

- [Flow (<flow/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-flow)

- [Flow Reference (<flow-ref/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-flow-ref)

- [For Each (<foreach/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-for-each)

- [Idempotent Message Validator (<idempotent-message-validator/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-idempotent-message-validator)

- [Invalidate Cache (<ee:invalidate-cache/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-invalidate-cache)

- [Invalidate Key (<ee:invalidate-key/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-invalidate-key)

- [Logger Component (<logger/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-logger)

- [Parallel For Each (<parallel-foreach/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-parallel-for-each)

- [Parse Template (<parse-template/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-parse-template)

- [Raise Error (<raise-error/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-raise-error)

- [Remove Variable (<remove-variable/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-remove-variable)

- [Round Robin (<component-xml-root/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-round-robin)

- [Scatter-Gather (<scatter-gather/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-scatter-gather)

- [Scheduler (<scheduler/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-scheduler)

- [Set Payload (<set-payload/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-set-payload)

- [Set Variable (<set-variable/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-set-variable)

- [Subflow (<sub-flow/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-subflow)

- [Transaction (<tracking:transaction/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-transaction)

- [Transform (<ee:transform/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-transform)

- [Try Scope (<try/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-try)

- [Until Successful (<until-successful/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-until-successful)

## See Also

- [Tutorials](https://docs.mulesoft.com/anypoint-code-builder/tutorials)
