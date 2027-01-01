---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab55292298e402ba88e0017808b552254608cac811a5e96154a800fa932646d7
title: Free and Trial Orgs Have New Rate Limits and Model Access Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_models_new_limits_free_trial.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_new_limits_free_trial.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 078277d653a4b1a57ef31cf4e577663c772bd7d81199f37ecfd7cb600364e69c
description: These changes may affect Developer Edition (DE) Orgs, Trailhead Playgrounds, and more.
products:
  - Cross Cloud
release: "264"
---
# Free and Trial Orgs Have New Rate Limits and Model Access Rules

These changes may affect Developer Edition (DE) Orgs, Trailhead Playgrounds, and more.

Org-level model request rate limits:

- 1,000 requests per hour
- 5,000,000 tokens per hour
- 1,000,000 tokens per minute

Model types:

- Models configured for Advanced Prompts are unavailable in Free and Trial orgs. See the Usage Type category in [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5&language=en_US) for details on each model.
- Features with dedicated rules, such as Agentforce Vibes and its allowlisted Opus models, retain their own limits.

Models API calls:

- 5 requests per minute
- 100 tokens per minute

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with an Einstein for Sales, Einstein for Platform, or Einstein for Service add-on.

**When:** These changes take effect starting the week of October 5, 2026.

#### See Also

- [_Salesforce Help_: Select Agentforce Model Option](https://help.salesforce.com/s/articleView?id=ai.agent_setup_select_model_provider.htm&language=en_US)
- [_Agentforce Developer Guide_: Access Models API with REST](https://developer.salesforce.com/docs/ai/agentforce/guide/access-models-api-with-rest.html#make-a-request)