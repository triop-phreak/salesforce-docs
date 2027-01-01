---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff0e68a4c881c1c5b16f9ceac4dbeb77aa8f05dcf395501ea618483fe52707d8
title: Optimize the Model Response of Tableau Agent to Fit Your Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_agent_model_selection.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_agent_model_selection.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a673cd9cdd40110615402d4e1a961b8c370846cb8f6795107da44fe0d56bcf3
description: Admins can now select an LLM model response setting for each agent using Agent Settings in Tableau Next.
products:
  - Cross Cloud
release: "262"
---
# Optimize the Model Response of Tableau Agent to Fit Your Workflow

Admins can now select an LLM model response setting for each agent using Agent Settings in Tableau Next.

Admins can choose between response speed and reasoning quality for different business scenarios.

- Best Accuracy (Default): Advanced reasoning for complex queries, multi-step analysis, and mission-critical insights.
- Best Performance: Optimized for speed—ideal for simple aggregations and high-volume queries.

For example, an agent used for Sales analytics could use Best Performance for fast answers to questions like "top deals this month" during live calls, while an agent used for Finance analytics could use Best Accuracy for complex fiscal calendar and hierarchy analysis.

The setting applies to all interaction surfaces of Tableau Agent.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Tableau Agent default settings use models from multiple vendors. The mix of vendors (such as OpenAI, Anthropic, and others) and models may change over time to optimize accuracy and performance.

If your organization has regulatory, data residency, or other data governance requirements, custom model configurations are available on request. Contact your account team or submit a request during the onboarding process, and a Salesforce representative will work with you to configure your environment to meet your requirements.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**When:** Available June '26

**How:** In Tableau Next, admins can select Agent Settings, select an active agent, and then click the LLM Model Selection tab. Select a response option (Best Accuracy or Best Performance), and then click Save.

Applies to agents based on the Analytics and Visualization template or custom agents that use the Data Analysis subagent.