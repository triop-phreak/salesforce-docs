---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d21319ed6252049361321e26b9329038e07c335ecb507c0760d9043f2e4b420e
title: Author and Manage AI Scorers in Sessions and Intents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_observability_scorer_authoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_observability_scorer_authoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0211f76cf0fac3936faba10fd1f5e81f857bd1e86b55fb7046b77c010d7ef2b
description: Create, test, and improve custom scorers from the session analysis workspace, then activate a version and set how many agent sessions it scores.
products:
  - Cross Cloud
release: "264"
---
# Author and Manage AI Scorers in Sessions and Intents

Create, test, and improve custom scorers from the session analysis workspace, then activate a version and set how many agent sessions it scores.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited Editions with Salesforce Foundations or Agentforce 1 Edition.

**When:** This functionality is available on a rolling basis in Salesforce orgs upgraded to Winter ’27 starting the week of November 30, 2026.

**Who:** To use Agentforce Studio in Agentforce Observability, assign the Access Agent Optimization and Data Cloud User permission sets.

**How:** In Agentforce Studio, under **Observe & Optimize**, select **Sessions & Intents**, and then select **Evaluations** to open **Manage AI Scorers**.

- Review standard scorers and custom scorers for the agent.
- Create a custom scorer. Define the labels and the prompt that tells the model how to evaluate the session.
- Save the scorer as a draft, test it on selected agent sessions, and review the score and the full model reasoning before you activate it.
- When you activate a version, set the percentage or number of agent sessions to score.
- To change the prompt or labels, open the scorer from a session or the session table. An active version is locked, so save your changes as a new version, retest it, and then activate it.

#### See Also

- [_Salesforce Help_: Review Sessions and Intents](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_use.htm&language=en_US)
- [_Salesforce Help_: Scorers and Custom Scorers (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_scorers.htm&language=en_US)