---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0a82d247ec0ca1cf0c3e94bb79b2b6e216d9bc2383ba10fb3187c2affe7ded9
title: Build and Publish Custom Flow Connectors on AgentExchange
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_agentexchange_build_and_publish_custom_flow_connectors_on_agentexchange.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentexchange_build_and_publish_custom_flow_connectors_on_agentexchange.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3d568715f7ebfe6647b3b444054678ec4c0d76b542b0d959f4e7a372f9092e1
description: Extend Flow to any external service by building custom connectors with MuleSoft Connector Builder. Salesforce customers can deploy a connector privately to their own org. AgentExchange partners can package a connector as a managed second-generation package (2GP), pass AgentExchange Security Review, and distribute or monetize it as a standalone listing on AgentExchange.
products:
  - Cross Cloud
release: "262"
---
# Build and Publish Custom Flow Connectors on AgentExchange

Extend Flow to any external service by building custom connectors with MuleSoft Connector Builder. Salesforce customers can deploy a connector privately to their own org. AgentExchange partners can package a connector as a managed second-generation package (2GP), pass AgentExchange Security Review, and distribute or monetize it as a standalone listing on AgentExchange.

**Where:** To install and use a custom Flow connector, your org must have the MuleSoft for Flow add-on.

**Who:** This feature is for these audiences:

- AgentExchange partners and ISV developers who want to build, package, publish, and monetize custom Flow connectors as managed 2GP solutions.
- Salesforce customers who want to build a custom Flow connector for use only in their own org (private deployment, no AgentExchange listing required).

**Why:** Until now, only Salesforce-built Flow connectors were available, which limited the range of systems customers could integrate with Flow. This release opens Flow to the full ISV ecosystem, so partners with API expertise can ship connectors for any external service — including niche and industry-specific systems. Customers can also build connectors directly for their own internal use without waiting for a connector to become available from ISV Partners.

**How:** Build your connector in MuleSoft Connector Builder and export it as a JAR. Customers can deploy the JAR directly to their org by using the new IntegArtifactDef metadata type. Partners package the connector as a standalone managed 2GP solution with Salesforce CLI, submit it for AgentExchange Security Review, and create a Partner Console listing once approved. Customers then install the package, configure a connection in Setup, and use the connector's actions in Flow Builder. Each connector operation consumes Automation Credits in the customer's org.

#### See Also

- [Connector Builder Overview](https://docs.mulesoft.com/connector-builder/)