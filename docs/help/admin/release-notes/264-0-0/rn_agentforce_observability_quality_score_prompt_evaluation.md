---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f33cab7f034898fbc429357dfed15eb6d6013a9f121d76a6df309fbe9d3ea6ae
title: Quality Score Now Uses Prompt-Based Evaluation in Agentforce Observability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_observability_quality_score_prompt_evaluation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_observability_quality_score_prompt_evaluation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 169a7018d1f07f0e9e4b891a47c918fc79a6872b1ba0eb3a85e4f48e2a4b724c
description: Quality Score now uses a prompt-based evaluation that provides a more accurate and transparent analysis of agent sessions.
products:
  - Cross Cloud
release: "264"
---
# Quality Score Now Uses Prompt-Based Evaluation in Agentforce Observability

Quality Score now uses a prompt-based evaluation that provides a more accurate and transparent analysis of agent sessions.

**Where:** This change applies to Quality Score in Agentforce Observability in Lightning Experience in Enterprise, Unlimited, and Developer editions.

**When:** This change is available on a rolling basis starting the week of August 15, 2026. Go to [trust.salesforce.com](https://trust.salesforce.com) for exact dates.

**Why:** Quality Score now uses a prompt-based evaluation instead of the previous calculation, which gives a more accurate and transparent analysis of sessions. The evaluator assesses each session against a defined set of criteria from the end user's perspective. Each score includes its reasoning so that you can see why a session received its rating.

Scores from before and after this change use different evaluation criteria. Compare trends across the change with care.

**How:** No action is required. Quality Score is an out-of-the-box evaluator that rates how well an agent's responses serve the user, from 1 (lowest) to 5 (highest). The evaluator assesses responses against criteria such as relevance, effectiveness, trust, and helpfulness. To see the full list, view the prompt in Prompt Builder under **Quality Score**.

#### See Also

- [_Salesforce Help_: Understand Quality Score](https://help.salesforce.com/s/articleView?id=ai.generative_ai_understand_quality_score.htm&type=5&language=en_US)