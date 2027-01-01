---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47e87f472f028eb4a5a6393d8e2119b04f1c0c71eb2ee85bf23028683d6e371e
title: Grant Users AI Access Without Credit Constraints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_service_unmetering_ai_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_service_unmetering_ai_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22809959f0c7de5f17dfa95436b2568d0499d9e1781365e9d7306f616023abb9
description: Give your employees and fulfillers room to work with the out-of-the-box AI capabilities and integrations that support IT service use cases. The AI capabilities include Agentforce actions, prompt templates, and integration actions, along with their supporting MuleSoft for Flow connectors.This unmetered access applies to all MuleSoft for Flow connectors and to custom connectors built on MuleSoft for Flow. Assigned users work with these capabilities without affecting your org's AI Flex Credit or MuleSoft Automation Credit allocation. Custom agent actions you build or customize continue to draw from your credit allocation as usual.
products:
  - Cross Cloud
release: "264"
---
# Grant Users AI Access Without Credit Constraints

Give your employees and fulfillers room to work with the out-of-the-box AI capabilities and integrations that support IT service use cases. The AI capabilities include Agentforce actions, prompt templates, and integration actions, along with their supporting MuleSoft for Flow connectors.This unmetered access applies to all MuleSoft for Flow connectors and to custom connectors built on MuleSoft for Flow. Assigned users work with these capabilities without affecting your org's AI Flex Credit or MuleSoft Automation Credit allocation. Custom agent actions you build or customize continue to draw from your credit allocation as usual.

**Where:** This change applies to both the AI Agents for Employees and Agentforce IT Service Desk licenses. For AI Agent for Employees, it applies to Enterprise, Performance, and Unlimited editions with the AI Agent for Employees add-on license. For Agentforce IT Service Desk, it applies to Enterprise and Unlimited editions.

**Who:** To use AI actions without affecting your org's credit allocation, employees need the Unmetered AI Usage for Employees permission set. Fulfillers who work on Service Desk actions need the Unmetered Base AI Usage for Service Desk permission set.

**Why:** Assigning this permission set helps your employees and fulfillers work with AI actions, related integrations, and MuleSoft for Flow connectors as part of their everyday tasks, including connector use cases that don't involve AI, instead of you monitoring credit consumption. Background AI processes that power core IT service functionality, such as automatic incident creation and Einstein-based assignment, run without affecting your credit allocation by default.

**How:** From Setup, in the Quick Find box, enter Users, and then select Users. Assign the appropriate permission set to your users based on their role. If your org previously used the global Unmetered User-Based AI permission set that was available as part of AI Agent for Employees SKU, assign the new Unmetered AI Usage for Employees permission set after Salesforce re-provisions your licenses.