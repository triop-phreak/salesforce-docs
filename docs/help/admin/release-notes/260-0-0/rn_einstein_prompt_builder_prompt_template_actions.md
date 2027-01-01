---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24f77efde42813fb5fc26d871508f8f99f5f87d76d8283a0a2cd138a54e577ed
title: Use Prompt Templates as Actions in Prompt Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_prompt_builder_prompt_template_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_prompt_template_actions.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64dc5a5f8c391c8842aa5d7cdf9a224149b0982bd5f3f3253b98e8f0a24f716a
description: Add prompt templates as actions. Invoke one prompt template from another to build consistent and modular prompt workflows.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Use Prompt Templates as Actions in Prompt Builder

Add prompt templates as actions. Invoke one prompt template from another to build consistent and modular prompt workflows.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with the Einstein for Sales, Einstein for Service, or Einstein Platform add-on.

**When:** This feature is available starting the week of April 6, 2026.

**Why:** Previously, prompt templates operated independently, which limited reuse. This update introduces a new action type that chains prompt templates, simplifying maintenance and supporting modular prompt design.

**How:** In Prompt Builder, select add a new action and select an existing prompt template. Configure the inputs for the selected template, and include its response as part of your main prompt. When the prompt runs, the referenced template runs first, and the response merges in the final response. You can also view performance insights, including latency and token usage, for each template in the Performance Insights panel.

#### See Also

- [_Salesforce Help_: Use Prompt Templates as Actions](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_use_prompt_template_actions.htm&language=en_US)
- [_Salesforce Help_: Add a Prompt Template as an Action](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_add_action_prompt_template.htm&language=en_US)