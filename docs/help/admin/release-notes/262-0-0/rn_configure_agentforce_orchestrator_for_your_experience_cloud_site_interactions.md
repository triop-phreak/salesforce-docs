---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2452963a761da05750ef2aac2fe847f0e101e23f6afb1ab5ec9738ef221526b
title: Configure Agentforce Orchestrator for Your Experience Cloud Site Interactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_configure_agentforce_orchestrator_for_your_experience_cloud_site_interactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_configure_agentforce_orchestrator_for_your_experience_cloud_site_interactions.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61e54f87cd6c834f1b658859f5c9eab6774f89727eec5a7ec2b332ea0d1b2923
description: Configure Agentforce Orchestrator to route interactions from your Experience Cloud site to the correct AI agents and service workflows. Define agent assignments, personalization signals, and routing configurations that support AI-driven self-service experiences on your site.
products:
  - Cross Cloud
release: "262"
---
# Configure Agentforce Orchestrator for Your Experience Cloud Site Interactions

Configure Agentforce Orchestrator to route interactions from your Experience Cloud site to the correct AI agents and service workflows. Define agent assignments, personalization signals, and routing configurations that support AI-driven self-service experiences on your site.

**Where:** This feature is available in Lightning Experience in Enterprise and Unlimited editions for an additional cost. To purchase, contact your Salesforce account executive.

- Aura Experience Cloud sites that use Build Your Own Template
- LWR Experience Cloud sites that use Build Your Own Template

**Who:** Available to admins who configure Experience Cloud sites and Agentforce Orchestrator.

**Why:** Agentforce Orchestrator connects conversations from an Experience Cloud site to AI agents and backend services. You create configurations that define which agents handle specific topics, what personalization signals apply, and how interactions map to Omni-Channel routing flows. Each configuration generates a configuration ID that you reference in Messaging Settings. This configuration makes sure that user requests route to the correct automation or service workflow. Admins can configure agent assignments, personalization signals, and greeting messages, and map configurations to suggestion themes, CTAs, and navigation items used across the Concierge interface.

**How:** From Setup, open Agentforce Orchestrator and create a configuration. Assign agents to topics and configure personalization settings. Use the generated configuration ID when configuring Messaging Settings.