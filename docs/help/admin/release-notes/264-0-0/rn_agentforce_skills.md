---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5277e1dd1bdc3e9de1b3d30557c4884cbe1705333cc8f946d0be89b06f2e1230
title: Build Reusable Skills for Agentforce Coworker
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6fca943c08e8f78298b6fe19453ce25e3cebdc85f206ce1e4224891e91aa985
description: A skill packages instructions, context, and tools into a reusable workflow for an AI agent. A prompt template returns one generated response. A skill runs a repeatable, multi-step task and can run tools, such as querying records or sending email. Create and publish the skill in Skill Builder, and then run it from Skills in Agentforce Coworker.
products:
  - Cross Cloud
release: "264"
---
# Build Reusable Skills for Agentforce Coworker

A skill packages instructions, context, and tools into a reusable workflow for an AI agent. A prompt template returns one generated response. A skill runs a repeatable, multi-step task and can run tools, such as querying records or sending email. Create and publish the skill in Skill Builder, and then run it from Skills in Agentforce Coworker.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with the Einstein for Platform add-on, the Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of October 19, 2026. Go to [trust.salesforce.com](https://trust.salesforce.com) for exact dates.

**Who:** Users with the AI Skill User permission set can create, edit, publish, share, and run skills. Users with the AI Skill Manager permission set can view and manage all skills in the org. Before you assign a permission set:

- For AI Skill User, provision the Einstein Prompt Builder add-on.
- For AI Skill Manager, provision the Einstein Platform add-on.

**How:** From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**. Assign AI Skill User or AI Skill Manager. Create the skill in Skill Builder from Agentforce Studio, or create it from Agentforce Coworker.

#### See Also

- [_Salesforce Help_: Get to Know Skills and Skill Builder](https://help.salesforce.com/s/articleView?id=ai.skill_builder_get_to_know.htm&type=5&language=en_US)
- [_Salesforce Help_: Give Users Access to Skills](https://help.salesforce.com/s/articleView?id=ai.skill_builder_give_users_access.htm&type=5&language=en_US)
- [_Salesforce Help_: How Users Work with a Skill](https://help.salesforce.com/s/articleView?id=ai.skill_builder_how_users_work.htm&type=5&language=en_US)