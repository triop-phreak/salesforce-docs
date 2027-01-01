---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0524774300e5590d512fa7614d434ce3c2afaf742d861950ef77a7276c99622
title: Evolve Flows Iteratively with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_builder_evolve_flows_with_einstein.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_evolve_flows_with_einstein.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9740d163b115a7eaeb36c62403f4538dac2d2b3f40396390b5a7f778b1330038
description: Improve and modify existing record-triggered and schedule-triggered flows by using natural language without starting from scratch. Use conversational prompts in the Agentforce panel to add, modify, and delete elements in a flow. This feature doesn’t consume generative AI credits.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Evolve Flows Iteratively with Agentforce

Improve and modify existing record-triggered and schedule-triggered flows by using natural language without starting from scratch. Use conversational prompts in the Agentforce panel to add, modify, and delete elements in a flow. This feature doesn’t consume generative AI credits.

**Where:** This change applies to Lightning Experience in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions. Verify Agentforce 1 editions feature availability with your account executive.

**Who:** Users with the Manage Flow permission or equivalent flow designer permissions who can create and edit flows.

**How:** Provision and enable [Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US) in your org. Turn on [Einstein generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US) in Setup. Then, open any existing record-triggered or schedule-triggered flow in Flow Builder. Opt in to migrate to Agentforce, then use the Agentforce panel to describe the modifications you want to make. For example:

- “Add a decision element to check if the opportunity stage is Closed Won”.
- “Remove the loop element that processes inactive accounts”.
- “Add a fault path to handle errors in the Create Records element”.

Agentforce processes your request and applies the changes to your flow, highlighting modifications on the canvas so you can quickly identify what changed.

![The Agentforce panel in Flow Builder showing conversational prompts to modify a flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/rn_automate_evolve_a_flow_agentforce.png)

#### See Also

- [_Salesforce Help_: Evolve a Flow with Agentforce](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_evolve_flow_with_einstein.htm&language=en_US)