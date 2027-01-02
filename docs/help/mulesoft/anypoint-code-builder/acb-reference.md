---
product: Anypoint Code Builder
---

# Anypoint Code Builder Components and Commands Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In Anypoint Code Builder, use components to build your integrations and implementations:

- [Built-In Connectors](#builtin-connectors)

- [Core Processors](#core-processors)

Use MuleSoft commands from the Command Palette:

- [Command Reference](ref-acb-commands)

Configure MuleSoft (**Mule**) settings, such as the EU or US cloud, and default Mule runtime and
Java versions:

- [MuleSoft Settings](ref-mule-settings)

Configure Anypoint Code Builder proxy settings in Visual Studio Code (VS Code) to work with your
network settings:

- [Using a Proxy in Anypoint Code Builder](ref-proxy-settings)

Meet hardware, storage performance, and antivirus exclusion guidance for Anypoint Code Builder:

- [Hardware and Storage Requirements](ref-hardware-storage-requirements)

Understand how Maven settings files are identified and updated:

- [Maven Settings Files](ref-acb-maven)

## Built-In Connectors

In Anypoint Code Builder, both integrations and implementations are Mule applications.

Anypoint connectors and modules are extensions to Mule runtime engine that process event data within
a Mule application. Connectors, unlike modules, also provide ways to connect to external systems or
services.

Built-in Anypoint connectors are available from the canvas and code editor for integration and
implementation projects. These connectors include:

- [Anypoint Connector for Agent2Agent (A2A) (Beta) (<a2a:/>)](../a2a-connector/latest/) (A2A
  Connector)

- [Anypoint Connector for Agentforce (<ms-agentforce:/>)](../agentforce-connector/latest/)
  (Agentforce Connector)

- [Anypoint Connector for Database (<db:/>)](../db-connector/latest/) (Database Connector)

- [Anypoint Connector for Einstein AI (<ms-einstein-ai:/>)](../einstein-ai-connector/latest/)
  (Einstein AI Connector)

- [Anypoint Connector for Email (<email:/>)](../email-connector/latest/) (Email Connector)

- [Anypoint Connector for File (<file:/>)](../file-connector/latest/) (File Connector)

- [Anypoint Connector for HTTP (<http:/>)](../http-connector/latest/) (HTTP Connector)

- [Java Module (<java:/>)](../java-module/latest/)

- [Anypoint Connector for MCP (MCP Connector) (<mcp:/>)](../mcp-connector/latest/)

- [Anypoint Connector for Salesforce (<salesforce:/>)](../salesforce-connector/latest/) (Salesforce
  Connector)

- [Anypoint Connector for Salesforce Data Cloud (<sdc:/>)](../salesforce-data-cloud-connector/latest/)
  (Salesforce Data Cloud Connector)

- [Anypoint Connector for Sockets (<sockets:/>)](../sockets-connector/latest/) (Sockets Connector)

- [Anypoint Connector for Workday (<workday:/>)](../workday-connector/latest/) (Workday Connector)

Connector XML tags start with a namespace followed by an operation, following the syntax
`namespace:operation`, such as `<db:select/>` for a Select operation in Anypoint Connector for
Database (Database Connector). For more information, see
[Using Anypoint Code Builder to Configure a Connector](../connectors/introduction/intro-config-use-acb).

Many other connectors are available from Anypoint Code Builder through Anypoint Exchange:

- US cloud (non-EU host): [Exchange (US)](https://anypoint.mulesoft.com/exchange/)

- EU cloud (EU host): [Exchange (EU)](https://eu1.anypoint.mulesoft.com/exchange/)

To find information about more connectors, see
[Anypoint Connectors Overview](../connectors/introduction/introduction-to-anypoint-connectors), and
find documentation on all [Anypoint connectors and modules](../connectors/).

## Core Processors

Configure message and event processing in an integration application or API implementation. Core
processors (also called Mule components) run on the Mule runtime engine.

- [Async (<async/>)](acb-component-async)

- [Batch Job (<batch:job/>)](acb-component-batch)

- [Cache Scope (<ee:cache/>)](acb-component-cache)

- [Choice (<choice/>)](acb-component-choice)

- [Custom Event (<tracking:custom-event/>)](acb-component-custom-event)

- [Dynamic Evaluate (<ee:dynamic-evaluate/>)](acb-component-dynamic-evaluate)

- [Error Handler (<error-handler/>)](acb-component-error-handler)

  Includes On-Error Continue (`<on-error-continue/>`) and On-Error Propagate
  (`<on-error-propagate/>`)

- [First Successful (<first-successful/>)](acb-component-first-successful)

- [Flow (<flow/>)](acb-component-flow)

- [Flow Reference (<flow-ref/>)](acb-component-flow-ref)

- [For Each (<foreach/>)](acb-component-for-each)

- [Idempotent Message Validator (<idempotent-message-validator/>)](acb-component-idempotent-message-validator)

- [Invalidate Cache (<ee:invalidate-cache/>)](acb-component-invalidate-cache)

- [Invalidate Key (<ee:invalidate-key/>)](acb-component-invalidate-key)

- [Logger Component (<logger/>)](acb-component-logger)

- [Parallel For Each (<parallel-foreach/>)](acb-component-parallel-for-each)

- [Parse Template (<parse-template/>)](acb-component-parse-template)

- [Raise Error (<raise-error/>)](acb-component-raise-error)

- [Remove Variable (<remove-variable/>)](acb-component-remove-variable)

- [Round Robin (<component-xml-root/>)](acb-component-round-robin)

- [Scatter-Gather (<scatter-gather/>)](acb-component-scatter-gather)

- [Scheduler (<scheduler/>)](acb-component-scheduler)

- [Set Payload (<set-payload/>)](acb-component-set-payload)

- [Set Variable (<set-variable/>)](acb-component-set-variable)

- [Subflow (<sub-flow/>)](acb-component-subflow)

- [Transaction (<tracking:transaction/>)](acb-component-transaction)

- [Transform (<ee:transform/>)](acb-component-transform)

- [Try Scope (<try/>)](acb-component-try)

- [Until Successful (<until-successful/>)](acb-component-until-successful)

## See Also

- [Tutorials](tutorials)
