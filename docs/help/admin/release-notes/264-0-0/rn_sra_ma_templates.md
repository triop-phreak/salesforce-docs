---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56186aa326b089c10bc340b87c2d96a5c69c5c7b5d4a4349a5bfafc701f44f0d
title: Simplify Multiple Agent Setup with Prebuilt Routing Flow Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_ma_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_ma_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee77f4f4cb6992dea8b6244af0a5936e49fc119bd8396d8fca11a241c796d662
description: Set up multiple agent routing faster with prebuilt flow templates for Service Assistant for Case, Messaging, and Voice. Each template comes with the variables, record lookup, and routing logic already in place. Previously, you built the flow from scratch and made every design decision yourself. Now you start from a working flow and customize it to your agents.
products:
  - Cross Cloud
release: "264"
---
# Simplify Multiple Agent Setup with Prebuilt Routing Flow Templates

Set up multiple agent routing faster with prebuilt flow templates for Service Assistant for Case, Messaging, and Voice. Each template comes with the variables, record lookup, and routing logic already in place. Previously, you built the flow from scratch and made every design decision yourself. Now you start from a working flow and customize it to your agents.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Einstein for Service, Agentforce for Service, and Agentforce 1 add-on licenses. This feature also requires the Service Planner Add-on license.

**When:** This feature is available starting December 2, 2026.

**Who:** To access and set up the flow templates, Service Assistant admins need the Service Planner Builder permission set.

**Why:** Each template is a complete autolaunched flow that already includes:

- An input variable that receives the record ID and an output variable that returns the agent's API name.
- A Get Records element that retrieves the record.
- A Decision element with a starter set of routing outcomes.
- An Assignment element for each outcome, plus one for your default agent.

Records that don't meet your routing criteria, or whose assigned agent is inactive, are routed to the default agent. Each template has basic starter routing criteria that you can modify as needed.

The Assign Service Assistant Agent to Case flow template routes cases to agents based on case origin (Web, Email, or Phone).

![The Case flow template in Flow Builder with Web, Email, Phone, and default agent outcomes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_ma_case_template.png)

The Assign Service Assistant Agent to Messaging Session flow template flow template routes messaging sessions to agents based on messaging channel (SMS or Enhanced Chat).

![The Messaging flow template in Flow Builder with SMS, Enhanced Chat, and default agent outcomes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_ma_msg_template.png)

The Assign Service Assistant Agent to Voice Call flow template flow template routes voice calls to agents based on call direction (Inbound or Outbound).

![The Voice flow template in Flow Builder with Inbound, Outbound, and default agent outcomes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_ma_voice_template.png)

**How:** In Flow Builder, create a flow from the template for your record type. Then update the Decision outcomes to match your routing criteria, and enter the API name of the agent that handles each outcome in the Assignment elements. Activate the flow, and then connect it to Service Assistant in the Setup Your Agent Assignment section of the Service Assistant Setup page.

#### See Also

- [_Salesforce Help_: Multiple Agents in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&language=en_US)
- [_Salesforce Help_: Set Up Multiple Agent Record Assignment](https://help.salesforce.com/s/articleView?id=service.sp_ma_setup.htm&language=en_US)