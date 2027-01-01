---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab0f3fe66152e338b19a2d80ad4bd933b5b2852d7a4e158da6c842fee67bbac2
title: Select Gemini for Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_agentforce_gemini.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_gemini.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9048f99f3fd97b85c133dd36571a6ba7d61a5a03ad51c82487a804a801fa4fcc
description: Select Google Gemini for LLM requests in Agentforce. This option is an alternative to the existing Salesforce Default option, which uses OpenAI, and the AWS-Hosted option, which uses Anthropic. The Google Gemini option uses Gemini 3.5 Flash. Google Gemini is supported for agents built in the new Agentforce Builder only. Don't select Google Gemini if you have active agents created in the legacy Agentforce Builder.
products:
  - Cross Cloud
release: "262"
---
# Select Gemini for Agentforce

Select Google Gemini for LLM requests in Agentforce. This option is an alternative to the existing Salesforce Default option, which uses OpenAI, and the AWS-Hosted option, which uses Anthropic. The Google Gemini option uses Gemini 3.5 Flash. Google Gemini is supported for agents built in the new Agentforce Builder only. Don't select Google Gemini if you have active agents created in the legacy Agentforce Builder.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Foundations or Agentforce 1 editions.

**When:** This feature is available starting the week of June 8, 2026.

**How:** To select the Google Gemini model option for Agentforce, from Setup, in the Quick Find box, enter Audit, Analytics, and Monitoring and select **Einstein Audit, Analytics, and Monitoring Setup**. Choose Google Gemini in the Select the Model for Agentforce section. The model option selection applies to all Agentforce agents.

If you previously created any prompts or custom actions or topics for Agentforce, test them after switching your model option.

For consistency, update custom agent actions to use Gemini 3.5 Flash on Vertex AI (Google).

#### See Also

- [_Salesforce Help_: Select Agentforce Model Option](https://help.salesforce.com/s/articleView?id=ai.agent_setup_select_model_provider.htm&language=en_US)