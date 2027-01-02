---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4b50d616d4e84f044b9fcd0f0f2e35cc98fb022c03b52f653f6c3f21450a06e9
title: AI Features and Data Usage
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/usage-home/ai-features-and-data-usage.md
canonical_url: https://docs.mulesoft.com/usage-home/ai-features-and-data-usage
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 809d8b7629cd1fd7adb167dc36e116d9b925795caf5c02bc887f6dabd0efbb9b
description: MuleSoft Documentation Site
products:
  - Usage Reports
latest: true
---
---
product: Usage Reports
keywords: ai features, data usage, data privacy, mulesoft ai, data handling, ai data policy
---

# AI Features and Data Usage

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MuleSoft AI features use your data to generate responses. Understanding what data each feature uses
helps you make informed decisions about privacy, compliance, and how you work with AI in MuleSoft.

By default, MuleSoft AI features access LLMs within the Salesforce Trust Boundary, a set of security
and data governance controls that keeps your data within Salesforce-managed infrastructure. MuleSoft
AI features process data you submit securely within Salesforce-managed boundaries and route it
through your connected Salesforce organization for tracking and billing. If you configure or bring
your own LLM (BYO-LLM), data processing is governed by your LLM provider’s terms. For clarity and
without limitation, the various third-party machine learning and generative AI model building
platforms that are supported within the MuleSoft Services and allow you to BYO-LLM are Non-SFDC
applications.

This table lists the Customer Data you submit to our services, as defined in our
[Main Services Agreement (MSA)](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Salesforce_MSA.pdf),
and usage data about your interactions with MuleSoft AI features. Customer Data that you submit to
MuleSoft AI features is not used to train AI models or shared across customers.

For more information about data usage, see Customer Data and Usage Data in the MSA. For billing
information, see
[Agentforce and Generative AI Usage and Billing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&type=5).

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Product</th><th>Feature</th><th>Data Used</th><th>Uses Generative AI</th></tr></thead><tbody><tr><td><p>Intelligent Document Processing (IDP)</p></td><td><p>Document Analysis with Custom Schemas</p></td><td><div><div><p>This feature uses documents that you upload in supported formats (images, PDFs, and TIFFs) as input, along with natural language prompts and questions that you provide. It also uses document schema metadata that you define, such as field names, descriptions, and data types, and sample data that conveys the expected output format.</p></div></div></td><td><div><div><p>Yes</p></div><div><ul><li><p>OpenAI GPT-4o, GPT-4o Mini, GPT-5.1, and GPT-5.2</p></li><li><p>Google Gemini 2.0 Flash 001 and 2.5 Flash</p></li><li><p>Anthropic Claude Sonnet 4.6</p></li></ul></div></div></td></tr><tr><td rowspan="2"><p>MuleSoft Vibes</p></td><td><p>Agent-Driven Development (flow generation, API specification generation, asset publishing, and more)</p></td><td><div><div><p>This feature uses natural language prompts that you type and, with your permission, project files such as code, requirements, and configuration, along with context that you attach such as logs, terminal output, and URLs. It grounds responses with MuleSoft metadata, such as connector and component descriptions, API design documentation, and public Anypoint Exchange metadata.</p></div></div></td><td><div><div><p>Yes</p></div><div><p>Anthropic Claude Sonnet 3.5 with OpenAI GPT-4o Mini for planning (via Amazon Bedrock)</p></div></div></td></tr><tr><td><p>DataWeave Generation</p></td><td><div><div><p>This feature uses input and output sample data that you provide, such as JSON, XML, and CSV, along with optional structure metadata and natural language instructions. It grounds responses with MuleSoft DataWeave function and operator documentation.</p></div></div></td><td><div><div><p>Yes</p></div><div><p>OpenAI GPT-4o</p></div></div></td></tr><tr><td><p>Anypoint Exchange</p></td><td><p>API Documentation Generation</p></td><td><div><div><p>This feature uses API specifications that you upload, such as RAML, OAS, SOAP, WSDL, AsyncAPI, GraphQL, and gRPC, along with asset metadata such as name, description, tags, and version.</p></div></div></td><td><div><div><p>Yes</p></div><div><p>OpenAI GPT-5</p></div></div></td></tr><tr><td><p>Connector Builder</p></td><td><p>AI-assisted connector generation</p></td><td><div><div><p>This feature uses OAS and API specifications that you provide, along with your natural language prompts and connector configuration metadata such as connections, operations, pagination, triggers, and value providers. It uses this data during generation, testing, packaging, and release phases of your connector project.</p></div></div></td><td><div><div><p>Yes</p></div><div><p>User’s configured model</p></div></div></td></tr><tr><td><p>Enhanced MuleSoft Experience</p></td><td><p>MuleSoft Agent</p></td><td><div><div><p>This feature uses natural language prompts that you type, along with the current page context within the enhanced experience and metadata accessible under your Access Management permissions, such as portfolio, governance, monitoring, cost, organization, and environment information.</p></div></div></td><td><div><div><p>Yes</p></div><div><p>OpenAI GPT-5 mini</p></div></div></td></tr><tr><td><p>Partner Manager</p></td><td><p>View Message Summaries</p></td><td><div><div><p>This feature uses the source or target payload that you open in Activity and summarize, including pre-translated and post-translated message content such as EDI and mapped JSON or XML. It also uses message context metadata, such as message type, sender, and receiver, along with extracted business data in the payload, such as order number, customer name, order details, and configured custom attributes like PO number or invoice number.</p></div></div></td><td><div><div><p>Yes</p></div><div><p>Einstein Generative AI</p></div></div></td></tr><tr><td><p>Runtime Manager</p></td><td><p>Diagnostics Agent</p></td><td><div><div><p>This feature uses Java thread dumps from your deployed applications and the Diagnostic Information Analysis File (DIAF), which includes application metadata, performance statistics, error messages and stack traces, and recent log entries. It also uses CloudHub or CloudHub 2.0 instance information and deployment configuration.</p></div></div></td><td><div><div><p>Yes</p></div><div><p>Google Gemini 2.5 Flash</p></div></div></td></tr></tbody></table>

## See also

- [Usage Reports](https://docs.mulesoft.com/usage-home/usage-reports)

- [Anypoint Platform Pricing](https://docs.mulesoft.com/usage-home/pricing)

- [Usage-Based Pricing: Usage and Rates](https://docs.mulesoft.com/usage-home/usage-metrics)
