---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2282320828224101d5282891e8ade7dd069b1c7befe2cc31f7763a567aa3a54e
title: Register a Third-Party Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_register_an_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_an_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43ec4b10dcf5d4634ae19deca52aade821d721d9ba5e7d42dc2419e485bff63f
description: Before a third-party AI agent works in your org, register it in the Headless Toolkit App and choose how its users authenticate.
products:
  - Salesforce Platform
release: "264"
---
# Register a Third-Party Agent

Before a third-party AI agent works in your org, register it in the Headless Toolkit App and choose how its users authenticate.

When you register an agent, you tell Salesforce where the agent runs. Salesforce issues the agent a consumer key. Agents that run on a provider's server also get a consumer secret. You enter these credentials in your agent provider, such as Claude.ai, so that the agent can connect to your Salesforce MCP server and act for your users.

## Authentication Methods

- **OAuth 2.0 web server flow**: With this option, the first time that users work with the agent, they log in to Salesforce and allow access. It's the quickest way to register your first agent, and it doesn't require an identity provider.
- **Enterprise-Managed Authorization (EMA)**: Your identity provider, such as Okta, confirms that the agent can act for a user through an Identity Assertion JWT Authorization Grant (ID-JAG). Users skip the Salesforce login and the prompt to allow access, and the agent follows your company's login policies. EMA requires more setup outside Salesforce.