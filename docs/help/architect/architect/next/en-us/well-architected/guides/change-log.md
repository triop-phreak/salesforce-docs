---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 6af0a35739d31385bd7e6ec1c76e3309e6d91f228500002cc5d058c8aa4e29d3
title: Change Log
collection: architect
version: next
locale: en-us
portal_url: https://docs.salesforce.com/architect/next/en-us/well-architected/guides/change-log.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/well-architected/guide/change-log.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 2bd8af236131c54b5d116951f869f48e097bdea2108a3941e0de8ccd8465e716
products:
  - Well-Architected Framework
  - Architect Site Content Repo
---
# Change Log

[View the Framework](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/framework.html) to explore the Well-Architected Framework for Salesforce.

This page tracks all updates to Architecture Center content. Check back regularly to stay current with the latest guidance.

## December 17, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data-360-architecture.html">Data 360 Architecture</a></strong>: Reorganized the guide around an agent scenario and the AIforce architecture, and added data residency, agent retrieval, agent memory, semantic data models, and Informatica integration.</td></tr>
</table>

## December 15, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/field-service-governor-limit-bottlenecks.html">Salesforce Field Service: Proactively Mitigating Governor Limit Bottlenecks</a></strong>: Added guidance on identifying and mitigating SOQL, asynchronous Apex, and CPU governor limit bottlenecks in Salesforce Field Service, using architecture, configuration, and automation patterns to protect scheduling and dispatch at scale.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #a96404; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Retiring</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/platform-transformation.html">The Salesforce Platform - Transformed for Tomorrow</a></strong>: Added a retirement notice: this guide retires on January 27, 2027, after which the page redirects to Get Started with Fundamentals.</td></tr>
</table>

**Reference Architectures**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/introduction.html">How to Build Salesforce Diagrams</a></strong>: Added sections on why to diagram, how to draw for your audience, and common diagramming mistakes, and grouped the existing standards under Diagram Guidelines.</td></tr>
</table>

## December 08, 2026

**Decision Guides**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/data-360-provisioning.html">Data 360 Provisioning</a></strong>: Clarified that companion orgs use the Data Cloud One app to reach a subset of Data 360 features shared from the home org, and that some features are view-only or unavailable. Replaced the feature parity goal with feature availability.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/get-started-data-360-decision-guides.html">Get Started with Data 360 Decision Guides</a></strong>: Updated the Data Cloud One summary to say companion orgs use a single Data 360 instance through the Data Cloud One app and reach a subset of Data 360 features, replacing the feature parity claim.</td></tr>
</table>

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data360-cleanrooms.html">Data 360 Clean Rooms</a></strong>: Corrected the clean room templates to the two Salesforce-provided use cases, segment overlap and activation, and removed the suppression, reach, lift, and campaign performance templates.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data360_integration_patterns_and_practices.html">Data 360 Integration Patterns</a></strong>: Corrected latency and activation claims: streaming JSON is processed about every 3 minutes, file storage activation is batch, and live queries cost more than precalculated ones. Updated authentication to external client apps.</td></tr>
</table>

**Reference Architectures**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/agentforce-byom-with-aws-sagemaker.html">Agentforce and AWS SageMaker BYOM System Landscape</a></strong>: at AWS re:Invent 2026, several AWS products were rebranded, and the diagram was updated to match. Additionally, more details on the use of AWS Quick were added to the use case narrative.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/agentforce-agent-invokes-aws-bedrock-agents-via-mcp.html">Agentforce and AWS Agent MCP System Landscape</a></strong>: at AWS re:Invent 2026, several AWS products were rebranded, and the diagram was updated to match. Additionally, more details on the use of AWS Quick were added to the use case narrative.</td></tr>
</table>

## December 01, 2026

**Framework**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/agentic-enterprise-trust.html">Trust for Agentic Enterprise</a></strong>: Updated subagent terms to current Agentforce Builder names (description, reasoning instructions, and reasoning actions). Described what Agentforce Builder and Agentforce Gateway Quota Management provide for deactivation, versioning, and outbound call limits. Added MCP tool allowlisting and Agentforce Gateway access control policies for outbound MCP connections, and clarified that standard actions enforce only the limits Salesforce builds in.</td></tr>
</table>

**Reference Architectures**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/agentforce-byom-with-aws-sagemaker.html">Agentforce and AWS SageMaker BYOM System Landscape</a></strong>: Added a system landscape depicting an architecture that combines the power of Agentforce and the Salesforce Platform with AWS data services and machine learning through Data 360 connections and the Einstein Platform.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/agentforce-agent-invokes-aws-bedrock-agents-via-mcp.html">Agentforce and AWS Agent MCP System Landscape</a></strong>: Added a system landscape depicting an architecture that combines the power of Agentforce and the Salesforce Platform with AWS Bedrock agents using the model context protocol (MCP).</td></tr>
</table>

## November 26, 2026

**Decision Guides**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/determining-agentic-vs-traditional-workflow-automation.html">Determining Agentic and Traditional Workflow Automation</a></strong>: Renamed "Data Cloud" to "Data 360", "Agentforce for Manufacturing" to "Manufacturing Cloud", and "Lead Nurturing Agent" to "Agentforce Engagement". Reworded the Inbound Lead Qualification rationale so the agent hands prospects to reps to book meetings instead of booking them itself.</td></tr>
</table>

## November 25, 2026

**Framework**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/agentic-enterprise-trust.html">Trust for Agentic Enterprise</a></strong>: Added Threat Modeling for Agentic Architectures (four trust zones, additional trust boundaries, outbound MCP and external service access, and conversation payload integrity) and Agent Governance Controls (kill switch, rate limiting, and change control for agent configuration). Specified that agents invoked by an employee run in that employee's own context, and that Trust Layer data masking does not apply to agents. Updated model selection guidance to the current org-wide options with per-agent override. Clarified that data sent to external AI services outside the Trust Layer follows that service's terms. Renamed Agent Builder to Agentforce Builder.</td></tr>
</table>

## November 24, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/mulesoft-agent-fabric-deep-dive.html">MuleSoft Agent Fabric - Deep Dive</a></strong>: Updated for current Agent Fabric capabilities: the registry now covers model proxies and gateways, an A2A bridge lets agents without native A2A support, including Agentforce agents, join an agent network, and agent networks can deploy to Runtime Fabric. Renamed Flex Gateway to Omni Gateway.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/end-user-identity-propagation.html">End-User Identity Propagation in Agents</a></strong>: Added OAuth 2.0 Token Exchange with CIBA as a third supported On-Behalf-Of method and updated the policy name to OAuth 2.0 OBO Credential Injection. Renamed Flex Gateway to Omni Gateway.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/agent-development-lifecycle.html">The Agent Development Lifecycle</a></strong>: Clarified that Utterance Analysis is available for Agentforce (Default) only and is replaced by Agent Analytics.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/mulesoft-architecting-agentic-enterprise.html">Architecting the Agentic Enterprise with MuleSoft</a></strong>: Clarified that the registry holds a single inventory of agents, MCP servers, APIs, and related services, including model proxies and gateways. Renamed Flex Gateway to Omni Gateway.</td></tr>
</table>

## November 18, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/architecting-with-headless-toolkit.html">Architecting with the Headless Toolkit</a></strong>: New fundamental guide for designing, securing, governing, and operating headless toolkit that expose platform data and business logic through MCP, APIs, CLIs, AI skills, and multi framework.</td></tr>
</table>

## November 12, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/agentic-integration-patterns.html">Agentic Integration Patterns</a></strong>: Updated for current Agentforce capabilities: human escalation from orchestrators and subagents, MCP server registration through API Catalog, and External Services actions in Agentforce Builder. Merged Pub/Sub API guidance into the Platform Events pattern.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/integration-patterns.html">Integration Patterns</a></strong>: Updated API access guidance to the API Enabled permission, SOQL query timeouts to the current execution and processing stages, the default query batch size to 2,000 rows, and platform event publishing to the at-least-once model with EventUuid deduplication.</td></tr>
</table>

## November 10, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/platform-multitenant-architecture.html">Platform Multitenant Architecture</a></strong>: Corrected the long text field (CLOB) limit to 131,072 characters and clarified that SOQL queries a single object or objects related to one another, while SOSL searches multiple objects whether or not they are related.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/platform-sharing-architecture.html">Platform Sharing Architecture</a></strong>: Clarified that manual shares are removed on record owner change unless the "Keep manual shares when transferring records" setting is enabled, and added quotes to the objects that support restriction rules.</td></tr>
</table>

## November 09, 2026

**Framework**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/operational-excellence.html">Operational Excellence</a></strong>: Corrected deployment guidance: production deployments are all-or-nothing because rollbackOnError must be true, and CloudHub 2.0 uses rolling update or recreate deployment models. Distinguished record-triggered, schedule-triggered, and autolaunched flows, and updated Data Detect and Field Audit Trail licensing wording and the platform status link.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/operational-excellence-devops-patterns.html">Operational Excellence - DevOps Patterns</a></strong>: Updated CI/CD references to Lifecycle Center and DevOps Center, validation-only deployments to sf project deploy validate, and sandbox data masking to Data Mask or Accelerate and Anonymize in Own.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/reliability.html">Reliability</a></strong>: Renamed Out of Region Disaster Recovery to Advanced Cross-Region Continuity and updated the Scale Test description.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/reliability-scalability-patterns.html">Scalability Patterns</a></strong>: Corrected Continuation limits to 3 parallel callouts per continuation and 3 chained callouts.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/resource-and-cost-optimization-storage-api-patterns.html">Storage and API Cost Optimization - Patterns</a></strong>: Corrected the Bulk API 2.0 ingest limit to 150 million records per rolling 24-hour period.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/resource-and-cost-optimization-agentic-patterns.html">Resource and Cost Optimization - Agentic Patterns</a></strong>: Updated MuleSoft guidance to size the shared Mule Credit pool from projected agent transaction volumes.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/operational-excellence-observability-patterns.html">Observability and Monitoring - Patterns</a></strong>: Revised the Field Audit Trail retention pattern to cover fields where historical values aid operations and compliance reporting, and removed an unsupported retention figure.</td></tr>
</table>

## October 27, 2026

**Framework**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/patterns-and-anti-patterns.html">Patterns and Anti-Patterns</a></strong>: Patterns and anti-patterns for the Well-Architected pillars are now reachable from one page. Adds Secure Development and Agentic Patterns for Trust, Agentic Patterns for Reliability, Continuous Improvement and Agentic Patterns for Operational Excellence, and Agentic Patterns for Fairness, so all 26 pattern documents are linked.</td></tr>
</table>

## September 09, 2026

**Framework**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/framework.html">Well-Architected Framework</a></strong>: The principled foundation for architectural quality on Salesforce, organized around five pillars (Trust, Reliability, Operational Excellence, Resource and Cost Optimization, and Fairness) that apply across traditional and agentic solutions.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/trust.html">Trust</a></strong>: Design secure, compliant solutions through the Shared Responsibility Model. Covers identity and access, data protection, compliance, secure development, and incident response.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/reliability.html">Reliability</a></strong>: Design available, resilient solutions that scale within governor limits and recover from disruption. Covers scalable data models, fault-tolerant transactions, availability monitoring, and disaster recovery.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/operational-excellence.html">Operational Excellence</a></strong>: Build observable solutions managed through defined procedures, automation, and continuous improvement. Covers observability, deployment safety, DevOps, and incident readiness.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/resource-and-cost-optimization.html">Resource and Cost Optimization</a></strong>: Design solutions that return maximum value per cost through efficient use of platform capacity and deliberate investment in what you buy. Covers TCO analysis, right-sizing, governor limits, and licensing discipline.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/fairness.html">Fairness</a></strong>: Ensure solutions are accessible, non-discriminatory, and transparent with human oversight of automated decisions. Covers WCAG 2.2 AA accessibility, bias detection, transparent decisions, and ethical governance.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/agentic-enterprise.html">The Agentic Enterprise</a></strong>: Companion to the Well-Architected Framework explaining what changes when solutions become agentic. Covers how humans, agents, and platforms work together inside governed business systems, and points to pillar-by-pillar guidance.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/agentic-enterprise-trust.html">Trust for Agentic Enterprise</a></strong>: Govern what agents may do and audit what they have done. Covers agent identity, scoped permissions, and comprehensive audit trails for autonomous action.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/agentic-enterprise-reliability.html">Reliability for Agentic Enterprise</a></strong>: Design reliable Agentforce solutions that anticipate non-deterministic failures. Covers multi-tier fallback chains, graceful degradation, and automatic recovery from disruption.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/agentic-enterprise-operational-excellence.html">Operational Excellence for Agentic Enterprise</a></strong>: Observe probabilistic agentic systems and manage them through the Agent Development Lifecycle. Covers agent observability, evaluation across quality dimensions, and lifecycle governance.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/agentic-enterprise-resource-and-cost-optimization.html">Resource and Cost Optimization for Agentic Enterprise</a></strong>: Keep agent consumption efficient and spend aligned with value. Covers bulkified Actions, disciplined context windows, consumption-based pricing models, and TCO modeling for variable agent workloads.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/agentic-enterprise-fairness.html">Fairness for Agentic Systems</a></strong>: Ensure agent-driven experiences are explainable, contestable, and equitable. Covers bias detection for consequential agent decisions, substantive human oversight, and the Einstein Trust Layer.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/well-architected/guide/change-log.html">Change Log</a></strong>: Tracks all updates to Architecture Center content, showing what's new, what's changed, and what's been removed.</td></tr>
</table>

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/async-fundamentals.html">Asynchronous Processing on the Lightning Platform</a></strong>: Updated Well-Architected Framework references from the legacy Trusted/Easy/Adaptable model to the current five-pillar taxonomy.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/platform-sharing-architecture.html">Platform Sharing Architecture</a></strong>: Updated Well-Architected Framework references from the legacy Trusted/Easy/Adaptable model to the current five-pillar taxonomy.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data-synchronization.html">Salesforce Data Synchronization</a></strong>: Updated Well-Architected Framework references from the legacy Trusted/Easy/Adaptable model to the current five-pillar taxonomy.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data-virtualization.html">Salesforce Data Virtualization</a></strong>: Updated Well-Architected Framework references from the legacy Trusted/Easy/Adaptable model to the current five-pillar taxonomy.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data360-document-ai.html">Data 360 Document AI</a></strong>: Updated Well-Architected Framework references from the legacy Trusted/Easy/Adaptable model to the current five-pillar taxonomy.</td></tr>
</table>

**Decision Guides**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/build-forms.html">Building Forms</a></strong>: Updated Well-Architected Framework references from the legacy Trusted/Easy/Adaptable model to the current five-pillar taxonomy.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/data-integration.html">Data Integration</a></strong>: Updated Well-Architected Framework references from the legacy Trusted/Easy/Adaptable model to the current five-pillar taxonomy.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/event-driven.html">Event-Driven Architecture</a></strong>: Updated Well-Architected Framework references from the legacy Trusted/Easy/Adaptable model to the current five-pillar taxonomy.</td></tr>
</table>

## July 26, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data360-document-ai.html">Data 360 Document AI</a></strong>: Extracting structured data from unstructured documents and grounding it in Data 360, making document content available across analytics, automation, and Agentforce.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/field-service-contractor-sharing-patterns.html">Architectural Patterns for Field Service: Optimizing Contractor Sharing and Visibility at Scale</a></strong>: Compares territory-based and account-based sharing patterns for governing external contractor networks in Field Service. Covers how to balance platform security with scheduling performance and build the data foundation for AI-driven scheduling with Agentforce.</td></tr>
</table>

**Decision Guides**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/data-360-interoperability.html">Data 360 Interoperability</a></strong>: Split Zero Copy federation into three distinct patterns (Live Query, Accelerated Query caching, and File Federation), with guidance on when to use each based on query frequency, latency, and cost.</td></tr>
</table>

## July 23, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/agentic-integration-patterns.html">Agentic Integration Patterns</a></strong>: Architectural blueprint for the integration patterns agents depend on. Covers how to design integrations that handle ambiguity, support safe repetition, and fail recoverably, and how the Salesforce platform delivers each pattern.</td></tr>
</table>

## June 10, 2026

**Reference Architectures**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/reference-diagrams">Reference Diagrams</a></strong>: Complete refresh of all diagrams to improve accessibility and readability. Updated product names. Other enhancements.</td></tr>
</table>

## May 29, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/integration-patterns.html">Integration Patterns</a></strong>: Legacy tools deprecated in favor of Flow and Platform Events. GraphQL and Pub/Sub API replace SOAP. OAuth 2.0 is now standard. Data Cloud expanded to include Data 360 and Zero Copy patterns. Event Relay bridges Salesforce with AWS EventBridge.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data-synchronization.html">Salesforce Data Synchronization</a></strong>: Comprehensive guide to data synchronization patterns on Salesforce. Covers batch sync, real-time sync, bidirectional sync, and conflict resolution strategies for keeping data consistent across systems.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data-virtualization.html">Salesforce Data Virtualization</a></strong>: Guide to accessing external data in real-time without copying it into Salesforce. Covers Salesforce Connect, External Objects, and zero-copy integration patterns with Data Cloud.</td></tr>
</table>

## May 06, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/hybrid-reasoning-agentforce-builder-agent-script.html">Hybrid Reasoning with New Agentforce Builder and Agent Script</a></strong>: Guide to combining LLM reasoning with deterministic logic in Agentforce. Shows when to use Builder's visual tools versus Agent Script for complex workflows requiring both AI flexibility and business rule precision.</td></tr>
</table>

## May 01, 2026

**Decision Guides**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/determining-agentic-vs-traditional-workflow-automation.html">Determining Agentic and Traditional Workflow Automation</a></strong>: Decision guide for choosing between autonomous agents and traditional automation. Compares Agentforce, Flow, Apex, and other automation tools based on use case characteristics like variability, human oversight, and integration complexity.</td></tr>
</table>

## April 10, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/integration-informatica-mulesoft.html">Leveraging MuleSoft and Informatica: “Better Together”</a></strong>: MuleSoft for application connectivity and APIs; Informatica for data integration, quality, and MDM. How to pair them for trusted scale and agentic workflows.</td></tr>
</table>

**Decision Guides**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/data-360-provisioning.html">Data 360 Provisioning Decision Guide</a></strong>: Updated to new decision guide format.</td></tr>
</table>

## April 08, 2026

**Decision Guides**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/data-360-provisioning.html">Data 360 Provisioning</a></strong>: Updated to new decision guide format.</td></tr>
</table>

## April 02, 2026

**Decision Guides**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/build-forms.html">Building Forms Decision Guide</a></strong>: Updated to new decision guide format; updates for product/feature currency.</td></tr>
</table>

## April 01, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/end-user-identity-propagation.html">End-User Identity Propagation in Agents</a></strong>: How to maintain end-user identity context when agents make API calls to external systems. Covers OAuth token exchange, named credentials, and patterns for ensuring agents act with appropriate user permissions rather than service account permissions.</td></tr>
</table>

## March 23, 2026

**Decision Guides**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/async-processing.html">Async Processing</a></strong>: Updated to new decision guide format.</td></tr>
</table>

## March 19, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data360-cleanrooms.html">Data 360 Clean Rooms</a></strong>: Guide to privacy-preserving data collaboration using Data Cloud Clean Rooms. Enables secure data sharing and analytics across organizational boundaries without exposing raw customer data.</td></tr>
</table>

**Decision Guides**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/event-driven.html">Event-Driven Architecture</a></strong>: Updated to new decision guide format.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/data-360-interoperability.html">Data 360 Interoperability</a></strong>: Updated to new decision guide format.</td></tr>
</table>

**Reference Architectures**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/aws-data-360.html">Zero-Copy Data Integration Architecture Between Salesforce Data 360 and Databricks</a></strong>: Reference architecture for connecting Data Cloud to Databricks lakehouse without data movement. Leverages zero-copy federation for real-time analytics and ML model training on unified customer data.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/data360-actions-activations.html">Data 360 Batch Activation and Event Driven Action Architecture</a></strong>: Reference architecture showing scheduled batch activations and real-time event-driven actions from Data Cloud. Demonstrates how to orchestrate both batch segments and streaming activations to downstream systems.</td></tr>
</table>

## March 18, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/async-fundamentals.html">Asynchronous Processing on the Lightning Platform</a></strong>: A guide comparing the products, tools, and approaches for asynchronous processing on the Salesforce Platform. Explains how each technology works under the hood, where async fits and where it doesn't, and the anti-patterns to avoid—complementing the Asynchronous Processing Decision Guide.</td></tr>
</table>

## March 12, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/cloudhub-high-availability.html">CloudHub 2.0 High Availability and Disaster Recovery</a></strong>: Application deployment options for MuleSoft Anypoint CloudHub 2.0 that meet high availability and disaster recovery requirements.</td></tr>
</table>

**Decision Guides**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/data-integration.html">Data Integration</a></strong>: Updated to new decision guide format.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/record-triggered.html">Record Triggered Automation</a></strong>: Updated to new decision guide format.</td></tr>
</table>

## March 09, 2026

**Decision Guides**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/event-driven.html">Event Driven Architecture Decision Guide</a></strong>: Updated to new decision guide format.</td></tr>
</table>

## February 26, 2026

**Decision Guides**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/data-integration.html">Data Integration</a></strong>: Added Data 360 and Data Cloud One as options for data integrations.</td></tr>
</table>

**Reference Architectures**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/sfdc-customer-zero-implementation.html">Customer Zero Data platform Reference Architecture</a></strong>: Reference architecture showing how Salesforce uses Data Cloud internally (Customer Zero). Demonstrates real-world implementation patterns for enterprise-scale data unification, identity resolution, and analytics.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/aws-data-360.html">Zero-Copy Data Integration Architecture Between Salesforce Data 360 and AWS</a></strong>: Reference architecture for federating Data Cloud with AWS data lakes (S3, Redshift) without copying data. Enables unified queries across Salesforce and AWS using zero-copy connectors and Data Cloud query federation.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/aws-data-360.html">Zero-Copy Data Integration Architecture Between Salesforce Data 360 and Snowflake</a></strong>: Reference architecture for connecting Data Cloud to Snowflake Data Cloud without data duplication. Leverages zero-copy federation for unified customer 360 views across both platforms.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/aws-data-360.html">Zero-Copy Data Integration Architecture Between Salesforce Data 360 and GCP</a></strong>: Reference architecture for federating Data Cloud with Google Cloud Platform (BigQuery, Cloud Storage). Demonstrates zero-copy integration patterns for analytics and ML workloads spanning Salesforce and GCP.</td></tr>
</table>

## February 25, 2026

**Decision Guides**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/data-360-interoperability.html">Data 360 Interoperability</a></strong>: Enhanced the diagrams for clarity.</td></tr>
</table>

## February 22, 2026

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data360_security_architecture.html">Data 360 Security Architecture</a></strong>: Comprehensive guide to securing Data Cloud implementations. Covers data classification, encryption at rest and in transit, access controls, audit logging, and compliance considerations for unified customer data platforms.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data360_integration_patterns_and_practices.html">Data 360 Integration Patterns</a></strong>: Pattern catalog for integrating Data Cloud with Salesforce clouds and external systems. Covers ingestion patterns, activation patterns, federation patterns, and best practices for building a unified customer data architecture.</td></tr>
</table>

## December 22, 2025

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/mulesoft-agent-fabric-deep-dive.html">Mulesoft Agent Fabric - Deep Dive</a></strong>: Deep dive into MuleSoft Agent Fabric architecture. Introduces the agent network concept and presents patterns for building intelligent, event-driven integration flows that combine traditional APIs with autonomous agent capabilities.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/mulesoft-architecting-agentic-enterprise.html">Architecting the Agentic Enterprise with Mulesoft</a></strong>: Added Integration Intelligence section.</td></tr>
</table>

## December 09, 2025

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/agent-development-lifecycle.html">The Agent Development Lifecycle</a></strong>: A methodology for building autonomous agents that adapts the traditional SDLC to their non-deterministic nature. Covers the five ADLC phases—Ideation and Design, Development, Testing and Validation, Deployment, and Monitoring and Tuning—with pro-code implementation guidance on Agentforce.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/agentic-enterprise-it-architecture.html">The Agentic Enterprise - The IT Architecture for the AI-Powered Future</a></strong>: A point of view on the IT architecture enterprises need over the next 3–5 years to capture the value of an agentic workforce. Outlines how the traditional five-layer IT architecture must evolve to support autonomous agents, with a reference architecture for CIOs, CDOs, and IT leaders.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/agentic-patterns.html">Agentic Patterns and Implementation with Agentforce</a></strong>: A taxonomy of the primary AI agent types—Conversational, Proactive, Ambient, Autonomous, and Collaborative—with CRM use cases and an architectural blueprint for building each on Agentforce using Flow, Apex, Data 360, Agent2Agent (A2A), and Model Context Protocol (MCP).</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/enterprise-agentic-architecture.html">Enterprise Agentic Architecture and Design Patterns</a></strong>: A pattern-based methodology for designing multi-agent solutions, inspired by object-oriented design patterns. Presents agentic patterns from simple intent detection to multi-agent separation of concerns and UX patterns, with diagrams, usage guidance, and examples of composing them into holistic agentic experiences.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/data-360-architecture.html">Data 360 Architecture</a></strong>: A guide to the architecture, capabilities, and design principles of Data 360, Salesforce's cloud-native, metadata-driven data platform. Covers how it unifies siloed enterprise data for analytics, AI, and agentic applications, with deep dives into interoperability, security, governance, real-time activation, and Clean Rooms.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/architecture-basics.html">Architecture Basics</a></strong>: An introduction to architecting on the Salesforce Platform's multitenant, metadata-driven architecture. Covers the three essentials every architect must understand: transactions and governor limits, the metadata-versus-data distinction, and platform APIs.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/platform-multitenant-architecture.html">Platform Multitenant Architecture</a></strong>: An under-the-hood technical brief on the multitenant, metadata-driven software architecture at the heart of the Salesforce Platform. Explains how the platform delivers reliable, scalable, and easily customizable applications across hundreds of thousands of tenants.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/platform-sharing-architecture.html">Platform Sharing Architecture</a></strong>: A guide to architecting the Salesforce sharing model to meet current and future data access requirements. Covers record-level access components, sharing model use cases, real customer sharing solutions, and troubleshooting guidance for advanced admins and architects.</td></tr>
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #2e844a; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Enhanced</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/platform-transformation.html">The Salesforce Platform - Transformed for Tomorrow</a></strong>: An under-the-hood look at the ground-up transformation of the Salesforce Platform for the AI era. Explores the architectural enhancements—across infrastructure, data, real-time scale, security, and resilience—that underpin Agentforce and keep the platform ready for next-generation agentic applications.</td></tr>
</table>

**Decision Guides**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/data-360-interoperability.html">Data 360 Interoperability</a></strong>: A framework for choosing how to integrate Data 360 with external data platforms such as Snowflake, Google BigQuery, Databricks, Amazon Redshift, and Amazon S3. Compares data ingestion, Zero Copy federation, and hybrid approaches against latency, cost, scalability, governance, and complexity requirements.</td></tr>
</table>

## December 02, 2025

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/step-based-async-framework.html">Step-Based Async Framework</a></strong>: Framework for running modular, scalable asynchronous jobs on Salesforce. Provides patterns for breaking long-running processes into steps with built-in observability, error handling, and resume capability for evolving enterprise needs.</td></tr>
</table>

## November 11, 2025

**Fundamentals**

<table style="border:none">
<tr style="border:none"><td style="border:none"><span style="display: inline-block; min-width: 80px; text-align: center; background-color: #0176d3; color: #ffffff; padding: 2px 8px; border-radius: 3px; font-size: 0.85em; font-weight: 500;">Published</span></td><td style="border:none"><strong><a href="https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/mulesoft-architecting-agentic-enterprise.html">Architecting the Agentic Enterprise with Mulesoft</a></strong>: Point of view for architecting the intelligent enterprise using MuleSoft. Explores how to combine traditional integration patterns with autonomous agents and AI-powered workflows for next-generation business automation.</td></tr>
</table>
