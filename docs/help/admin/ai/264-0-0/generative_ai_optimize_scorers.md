---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3772960062db7d731cab37d89522c54e4ee9954c4963e3282922871f4f05e521
title: Evaluate Agent Sessions with Scorers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_optimize_scorers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_scorers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35d8d4537284a44e7bb2e5b2a8f001dd7020bae980320c379b28a08fc9e32bd5
description: Scorers evaluate completed agent sessions for quality and business outcomes, using standard scorers or custom prompt templates.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Evaluate Agent Sessions with Scorers

Scorers evaluate completed agent sessions for quality and business outcomes, using standard scorers or custom prompt templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce Observability is available in Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Salesforce Foundations or <strong>Agentforce 1</strong> Edition. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent Analytics and Agentforce Session Tracing are available in <strong>Government Cloud Plus</strong> and <strong>Government Cloud Plus Defense</strong>. For availability by feature, see <a href="https://help.salesforce.com/s/articleView?id=005390568&amp;type=1&amp;language=en_US" target="_blank">Agentforce in Government Cloud Available Products and Features</a>.</td></tr></tbody></table>

Scorers require Salesforce Standard Data Model version 1.130 or higher.

Create and run scorers with the API, or create them in Agentforce Studio. Creating scorers in Agentforce Studio is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion. Creating and running scorers with the API is generally available.

## What Scorers Evaluate

Scorers evaluate how agents handle sessions and which business outcomes those sessions produce. Measure resolution and containment quality, classify conversation topics and intents, extract structured values such as case IDs, and generate open-ended summaries such as customer frustration signals. Use the results to track compliance and policy adherence, monitor trends in Analytics, and find sessions that need a closer review so you can improve prompts, instructions, or agent behavior. Run scorers with prompt templates, with the API, or manually in Agentforce Studio.

Configure scorers and score sessions with the API (generally available) or in the Agentforce Studio UI (beta).

There are two kinds of scorers.

- Standard scorers are provided by Salesforce.
- Custom scorers are defined by your org to evaluate business-specific criteria.

## Considerations and Limitations

- Scorers are available in Lightning Experience where Agentforce Session Tracing and Agent Analytics are turned on.
- The Sales Development Representative (SDR) agent appears in **Scorer Hub** and doesn't appear in the agent list on the Sessions & Intents page.
- Standard scorers (Abandon Score, Deflection Score, and Response Quality Score) are created when the Session Tracing Data Model (STDM) is provisioned. If they are missing, check for a provisioning issue.
- Avoid numeric scorers that use a 0 to 1 scale. Large language models score narrow numeric ranges poorly.
- Scorers that you create in Tests aren't visible on Sessions & Intents. Those scorers don't receive an end timestamp, so the data action that starts custom scorer evaluation doesn't run.
- Standard and custom scorers are limited to 50,000 scoring requests per day, per org.
- Standard Deflection and Abandonment model calls aren't billed against Data 360 credits.

## How Scorers Work

A scorer runs automatically after a session ends. After it runs, the session is associated with the scorer, and labels and scores appear in Agentforce Observability.

- A scorer evaluates a configurable percentage of sessions, called the sampling rate.
- A scorer can evaluate an entire session or individual intents.
- Scores are applied at session end, not during the live conversation. Sessions must receive an end timestamp for the scoring data action to run.
- Scorers don't affect the agent's latency or performance during live conversations because scoring runs after the session ends.
- Trigger custom scorers with the `TriggerAgentBulkScoring` standard action.

## Standard Scorers

Standard scorers are prebuilt evaluations that are created automatically when STDM is provisioned. Agentforce includes Deflection Score, Abandon Score, and Response Quality Score. These scorers run on agent sessions without extra configuration.

Agentforce includes these standard scorers.

- **Abandon Score** indicates whether the customer ended the session before the agent resolved the issue.
- **Deflection Score** indicates whether the agent resolved the interaction without a human escalation.
- **Response Quality Score** measures intent response quality against Salesforce criteria.

Clone a standard scorer to create a custom version with different logic. A standard scorer can't be edited directly.

## Custom Scorers

Standard analytics measure outcomes such as Abandon Score and Deflection Score. Your business can define these outcomes differently, or evaluate criteria such as agent accuracy, security, sentiment, empathy, relevance, and compliance. Custom scorers use prompt templates to define these metrics and run automatically on completed agent sessions.

Watch how a sentiment scorer adds results to the Sessions & Intents table, helps identify sessions that need attention, and supports investigation from session details (English only).

Choose an output pattern based on how you want to use the results.

- Predefined (fixed) scorers return one value from a fixed list that you define. Use this pattern for classification where outputs must stay within approved labels.
- Free-form (open-ended) scorers return unconstrained output, such as text, a number, or a URL, based on your prompt and output type settings. Use this pattern for richer or exploratory insights.

Scorer results are associated with the evaluated session, appear in Agentforce Studio, and are stored in Data 360 through the Analytics Foundation semantic data model. Use the results to filter sessions, investigate patterns, and refine agent instructions.

Create and run custom scorers with APIs (generally available) or in Agentforce Studio (beta). In Agentforce Studio, create, refine, and publish a custom scorer in Tests. Then activate the published scorer for an agent from Sessions & Intents. See [Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_test_agents.htm&release=264.0.0&type=5 "Test your AI agents at scale with a flexible, AI-driven testing workflow in Agentforce Studio Testing Center. Build test suites, generate test cases, and run evaluations across many scenarios at once in a spreadsheet-inspired interface designed to help you validate and debug agent conversations.").

## Scorer Template Examples

Prompt examples cover basic structures and advanced patterns for thresholds, fallback labels, mixed outputs, and multiple labels. Go to [Custom Scorer Prompt Examples](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_scorer_examples.htm&release=264.0.0&type=5 "Use basic and advanced prompt examples to create custom scorers for common evaluation patterns.").

## Create and Manage Scorers in Agentforce Studio

Create and publish custom scorers in Tests. Then, from Sessions & Intents, open **Manage Scorers**. The Manage AI Scorers window lists standard and custom scorers for the selected agent.

1. In Agentforce Studio, select **Tests**.
2. Create a custom scorer in a new or existing test, refine it, and publish it. For instructions, see [Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_test_agents.htm&release=264.0.0&type=5 "Test your AI agents at scale with a flexible, AI-driven testing workflow in Agentforce Studio Testing Center. Build test suites, generate test cases, and run evaluations across many scenarios at once in a spreadsheet-inspired interface designed to help you validate and debug agent conversations.").
3. Select **Sessions & Intents**.
4. Select the agent that you want to score.
5. Select **Manage Scorers**.

The Manage AI Scorers window shows each scorer's versions, description, input level, sampling rate, type, and status.

**Manage AI Scorers**

![The Manage AI Scorers window lists standard and custom scorer versions, descriptions, input levels, sampling rates, types, statuses, and row-level actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimization_scorer_modal.png)

1. Find a version with a status of **Available**.
2. From its row-level action menu, select **Activate**.
3. In the Activate AI Scorer window, set **Session Sampling Percentage** from 0 through 100. The percentage is the share of the agent's sessions that the scorer evaluates.
4. For **Input Level**, select **Session** to evaluate an entire session or **Intent** to evaluate individual intents.

**Activate AI Scorer**

![The Activate AI Scorer window includes controls for the session sampling percentage and the Session or Intent input level.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimization_scorer_activate.png)

1. Select **Activate**.

The scorer's status changes to **Active**, and it scores data collected for the agent from that point forward.

For an active scorer, open the row-level action menu.

- Select **Update Data Sampling** to change the percentage of sessions that the scorer evaluates.
- Select **Deactivate** to stop applying the scorer to new sessions.
- Select **Edit AI Scorer** to open the scorer in Tests.

Send selected sessions from Sessions & Intents to Tests. Agentforce Studio creates a test suite and adds the selected sessions so that you can evaluate them with scorers and compare results.

## Use Scorer Results

After a scorer runs, use its labels, scores, dimensions, and metrics to review agent performance.

- **Sessions & Intents**. View scorer results and filter sessions by custom scorer dimensions.
- Session details. Review the scorer labels and scores associated with a session.
- **Agentforce Observability**. Filter data by scorer results.
- Analytics dashboards. Use custom scorer measures as metrics for reporting.

## Scorers with the API

Use APIs to create and run custom scorers. For request and response details, see [Custom Scorers API Reference](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-custom-scorers.html).

Scorer configuration includes these fields.

- Define scorer identity, versioning, engine type, scope, and output type in scorer metadata.
- Use either predefined values or open-ended output configuration based on scorer type.
- Associate scorer versions with agent API names and sampling rates before activation.
- Make sure that the scorer version status is `Available` before you run it.

Output types are based on standard Lightning types (Boolean, DateTime, Number, Text, and URL). For type-level details, see [Standard Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/references/lightning-types/lightning-types-reference.html).

Create an `AiAgentScorerDefinition` with the Metadata API. The structure depends on whether the scorer uses predefined categorical labels, free-form text, or a number.

Run scorers in one of these ways.

- Prompt-based scorers. Use the `TriggerAgentBulkScoring` standard action for custom scorers that call a large language model.
- Manual scorers (Annotation API). Use `ingestManualAgentScores` to submit human-reviewed values for scorers configured with `engineType=Manual`. Callers that already submit predefined scorer input values can keep that request format.

For related platform references, see [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/) and [SOAP API Developer Guide: Annotation](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_annotation.htm).

All input IDs and scorer API names in one request must belong to the same agent.

- **[Custom Scorer Prompt Examples](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_scorer_examples.htm&release=264.0.0&type=5)**  
    Use basic and advanced prompt examples to create custom scorers for common evaluation patterns.