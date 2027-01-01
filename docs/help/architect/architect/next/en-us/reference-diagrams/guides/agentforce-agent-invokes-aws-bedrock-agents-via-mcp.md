---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 7e8610d83e625178573c6d882addc9c456812fbc30dd14f89d2bfd03e4cad937
title: Agentforce and AWS Agent MCP System Landscape
collection: architect
version: next
locale: en-us
portal_url: https://docs.salesforce.com/architect/next/en-us/reference-diagrams/guides/agentforce-agent-invokes-aws-bedrock-agents-via-mcp.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/reference-diagrams/guide/agentforce-agent-invokes-aws-bedrock-agents-via-mcp.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 56a2a47d8770216986d8b79b3b056bcdc4bf1c4278c8b89505915b29e48283fe
products:
  - Reference Diagrams
  - Architect Site Content Repo
---
# Agentforce and AWS Agent MCP System Landscape

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/landscapes/agentforce-agent-invokes-aws-bedrock-agents-via-mcp.webp" alt="agentforce + aws agent mcp system landscape - an Agentforce orchestrator agent invoking Amazon Bedrock agents through MCP and MuleSoft Agent Fabric to process a product return">

## Description

This system landscape diagram illustrates the strength of the Salesforce partnership with the Amazon Web Services (AWS) ecosystem. It depicts an architecture that combines the power of Agentforce and the Salesforce Platform with AWS Bedrock agents using the model context protocol (MCP). The primary use case shown is a customer service employee who needs to process a return for a defective product on behalf of a customer. To do so, the employee engages a custom-built product support Agentforce Agent.

The solution is based on a traditional Salesforce implementation comprising Sales Cloud, Service Cloud, Data 360, and Agentforce. Surrounding the core platform are the surfaces and tools employees rely on every day - Slack, the Lightning UI (Coworker and Workflows), Claude (Claudeforce), and AWS Quick. AWS Quick is an AI workspace built for work, and allows teams to use AI agents to research, analyze and act across Salesforce data and applications.

The custom Employee Product Support Agent has been deployed into Agentforce. It is an orchestrator agent. When a request arrives, the orchestrator consults its subagents to discover which subagents can help. If it determines an external subagent is needed, it uses the MCP protocol to connect to the subagent from an Agentforce action. The MCP client delegates the work downward through MuleSoft Agent Fabric. This tier enables the Agentforce agent to call AWS-native agents through a standardized, governed tier, with the employee experiencing it all as a single, seamless conversation.

Underpinning these interactions are Sales Cloud, Service Cloud, and Data 360, which supply the accounts, cases, purchase history, and unified profile data that ground the agentic reasoning. Having the grounded context ensures that the agents contribute to the conversation with accuracy.

In AWS, the Amazon Bedrock AgentCore Gateway receives the MCP request, and Amazon Cognito authenticates it. The AgentCore Gateway unpacks the MCP request, and then delegates the request to one of two custom built subagents - Warranty agent and Return Merchandise Authorization (RMA) agent. They complete the full return lifecycle, first verifying warranty coverage for the defective product and then processing the return.

A separate use case in the diagram highlights the AWS DevOps Agent operating within Slack. The Slack workspace is connected to the Salesforce Platform and associated with the AWS Devops Agent Space. The DevOps agent is invited into a Slack channel, where team members collaborate in the natural flow of their conversations. This brings AWS-hosted operational assistance to the point of work for technical staff.

## Downloadable Links

- [Lucid](https://lucid.app/lucidchart/editNew/811c7e19-9466-4fae-9800-fe4b0c03c37f)
- [Image](https://architect.salesforce.com/ns-assets/reference-architectures/landscapes/agentforce-agent-invokes-aws-bedrock-agents-via-mcp.webp)
