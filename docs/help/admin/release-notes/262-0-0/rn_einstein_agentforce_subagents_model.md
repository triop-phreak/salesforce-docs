---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d64ef48de8978cad167afcaa26a45c8096ac26ead9c9211fe2fac56b0f0dcb93
title: Control Which Model Each Subagent Uses in Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_einstein_agentforce_subagents_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_agentforce_subagents_model.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26c4e9d1529ae6d66e23b4d8c918358f2ff68bcbca323f2f6c2ef8a1ed86eb9e
description: Select the model that gives your subagent the best balance of speed and reasoning depth for its specific job. For example, a subagent that performs simple tasks can run on a smaller model and one that manages complex tasks can use a larger one. Previously, you could only set a model for a subagent with Agent Script.
products:
  - Cross Cloud
release: "262"
---
# Control Which Model Each Subagent Uses in Agentforce Builder

Select the model that gives your subagent the best balance of speed and reasoning depth for its specific job. For example, a subagent that performs simple tasks can run on a smaller model and one that manages complex tasks can use a larger one. Previously, you could only set a model for a subagent with Agent Script.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** This change is available starting the week of June 29, 2026.

**How:** Open an agent in Agentforce Builder and then select a subagent from the Explorer panel. On the subagent’s page in Canvas view, click ![Plus icon on subagent page in Canvas view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_einstein_agentforce_model_override_plus.png) or enter / and then select **Model Override**. Select a model from the dropdown.

![Model override dropdown on a subagent page in Canvas view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_einstein_agentforce_model_override_menu.png)

By default, every agent and subagent uses the model specified on the Einstein Audit, Analytics, and Monitoring Setup page.

#### See Also

- [_Salesforce Help_: Choosing an AI Model for a Subagent](https://help.salesforce.com/s/articleView?id=ai.agent_subagents_model.htm&language=en_US)
- [_Salesforce Help_: Building Agents in Canvas View](https://help.salesforce.com/s/articleView?id=ai.agent_canvas.htm&language=en_US)