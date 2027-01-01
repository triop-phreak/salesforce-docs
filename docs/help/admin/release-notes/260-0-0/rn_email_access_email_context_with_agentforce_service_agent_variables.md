---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4582a6a0279921aeabce3134cac3be900c745f8298a683d14541567bad1c3dc4
title: Access Email Context with Agentforce Service Agent Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_email_access_email_context_with_agentforce_service_agent_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_email_access_email_context_with_agentforce_service_agent_variables.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d785cfe245150a9ae2fd11d35a75341a87a1a7e07fc56fda29a156c442f5390e
description: Use new context variables to pass information from the Service Email Connection directly to your agent. You can reference specific variables in topics and actions for more precise control over your implementation. Admins can now avoid relying on plain text instructions to obtain context.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Access Email Context with Agentforce Service Agent Variables

Use new context variables to pass information from the Service Email Connection directly to your agent. You can reference specific variables in topics and actions for more precise control over your implementation. Admins can now avoid relying on plain text instructions to obtain context.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions.

**Why:** Direct variable referencing replaces the previous method that used plain text instructions to retrieve context passed by the Service Email Connection. Transitioning to these variables makes sure that your topics and actions consistently access the correct Case ID, end-user email, and Contact ID.

**How:** New Agentforce Service Agents include these variables by default. You have to manually add them to existing agents by deactivating the agent and using the **Context tab** in the Agentforce Builder. Create variables for emailCaseId, endUserEmail, and endUserContactId, ensure **Allow value to be set by API** is true.