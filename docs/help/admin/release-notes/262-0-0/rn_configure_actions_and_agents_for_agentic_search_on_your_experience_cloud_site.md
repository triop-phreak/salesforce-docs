---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 416a9ae821a4e012c3381ef6377add2c27ed598fd80d409652bca7a57323ab03
title: Configure Actions and Agents for Agentic Search on Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_configure_actions_and_agents_for_agentic_search_on_your_experience_cloud_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_configure_actions_and_agents_for_agentic_search_on_your_experience_cloud_site.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78607912a19790567e772d0630382d7388c80d9a147385e3a1e638c82466018b
description: Define which agents handle search topics and which actions users can complete directly from search results on your Experience Cloud site.
products:
  - Cross Cloud
release: "262"
---
# Configure Actions and Agents for Agentic Search on Your Experience Cloud Site

Define which agents handle search topics and which actions users can complete directly from search results on your Experience Cloud site.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions with Foundations. Available on:

- Aura Experience Cloud sites that use Build Your Own Template
- LWR Experience Cloud sites that use Build Your Own Template

**Who:** Available to admins with the Manage Agentforce Self-Service permission.

**Why:** Agentic Search interprets user intent and returns responses that include both information and actions. Instead of returning only knowledge results, search can surface actions such as creating a case, resetting a password, or checking order status. You configure how Agentic Search responds to queries from a centralized Setup page. These configurations determine which agents handle different topics and which actions appear in search responses. Admins can configure:

- Agent-topic mapping: Assign agents to handle queries for specific topics such as billing, IT requests, or HR policies.
- Action availability: Define which actions appear as response options when users submit a search query.
- Search scope: Choose whether Agentic Search retrieves information from Enterprise Knowledge, Salesforce Knowledge, or both.
- Fallback behavior: Define how search responds when it detects no intent or finds no matching action.

**How:** From Setup, open Agentforce Self-Service and select **Agentic Search Configuration**. Create a configuration, assign agents to topics, define available actions, and associate the configuration with your Experience Cloud site.