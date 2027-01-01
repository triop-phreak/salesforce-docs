---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a583fe87d7d518b3460c660e5823e2810967caff75bca34fe212f16268421b3d
title: Get AI Relationship Research Insights Directly in Your Agentforce Conversations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_airr_get_insights_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_airr_get_insights_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52767f0f60cdcd6a76cd30f43d630c0cf27d3f8d9888f351839373f5fd9fbef5
description: Ask the Agentforce AI Relationship Research agent for insights about an account or contact and see the key people and companies connected to that record without leaving the conversation. The AI Relationship Research Agent identifies the relevant record, surfaces the key people and companies connected to it, explains each relationship, and provides supporting evidence. It also turns those connections into actionable insights, recommending who to engage and the best path to reach them.
products:
  - Cross Cloud
release: "264"
---
# Get AI Relationship Research Insights Directly in Your Agentforce Conversations

Ask the Agentforce AI Relationship Research agent for insights about an account or contact and see the key people and companies connected to that record without leaving the conversation. The AI Relationship Research Agent identifies the relevant record, surfaces the key people and companies connected to it, explains each relationship, and provides supporting evidence. It also turns those connections into actionable insights, recommending who to engage and the best path to reach them.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**Who:** To use AI Relationship Research, your org needs an AI Relationship Research license, a provisioned Data 360 org, and Einstein Generative AI enabled. Assign the AI Relationship Research Admin permission set to admins who set up and configure the feature, and the AI Relationship Research User permission set to end users who generate and view relationship insights.

**How:** From Setup, in the Quick Find box, enter Agentforce Agents, and then select **Agentforce Agents**. Create a new agent in Agentforce Builder or open an existing one. In the Subagents panel, click **Add from Asset Library**, search for and select **AI Relationship Research Sub Agent**, and click **Add to Agent**. To test the feature, open the Preview tab, go to the Live Test section, and ask the agent to generate or retrieve relationship insights for a record.

#### See Also

- [_Salesforce Help for AI Relationship Research_: Agentforce for AI Relationship Research](https://help.salesforce.com/s/articleView?id=xcloud.airr_ai_relationship_research_subagent.htm&language=en_US)