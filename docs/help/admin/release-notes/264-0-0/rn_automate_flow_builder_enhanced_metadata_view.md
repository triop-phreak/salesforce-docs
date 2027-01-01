---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 812f5c0da1ef19a4a3f4b7e5741d811cc50c6cb2999543bb2336729618585e7c
title: See Agent Actions and Tools Without Leaving Flow Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_builder_enhanced_metadata_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_enhanced_metadata_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87b5fd6f7db7e55ec137bb3ff78e554d8b529d04bcda4049a5091c9ab9f7eeab
description: See key agent metadata, including action names, types, and brief descriptions, directly on the agent's information panel in the Flow Builder canvas, without opening the full record or navigating to Agentforce Builder. The expanded view helps you quickly assess what an agent is capable of while staying in Flow Builder.
products:
  - Cross Cloud
release: "264"
---
# See Agent Actions and Tools Without Leaving Flow Builder

See key agent metadata, including action names, types, and brief descriptions, directly on the agent's information panel in the Flow Builder canvas, without opening the full record or navigating to Agentforce Builder. The expanded view helps you quickly assess what an agent is capable of while staying in Flow Builder.

**Where:** This change applies to Lightning Experience. It's available in Enterprise, Performance, Unlimited, and Developer editions with the Agentforce for Sales, Agentforce for Service, or Agentforce Platform add-on. To purchase, contact your Salesforce account executive.

**Why:** When you're troubleshooting or modifying a flow that another admin built, expand the agent's information panel to see which actions the agent uses without switching context to Agentforce Builder. The panel shows each action's name, type, and description, so you can spot gaps or unexpected configurations during testing. The view reflects the current state of any agent, including agents that you or another admin last configured in Agentforce Builder rather than Flow Builder.

**How:** In Flow Builder, select the **Run Agent** element and then select an agent. Expand its information panel to see the agent's assigned actions, including each action's name, type, description, and API name.

![The Flow Builder canvas shows a Run Agent element with its information panel open. The Subagents and Actions section lists Agent Router and Reservation Management. The Get Available Time Slots action is expanded to show its action type, description, and API name.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/automate/264_rn_automate_flow_enhanced_metadata_view.png)