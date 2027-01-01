---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 526a370266160ff18300ae06c8bafe76c9987cfb9334f8089860c732552eff8e
title: Plan Your Tableau Agent Implementation for Conversational Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_ai_concierge_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_ai_concierge_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03cc6524932eb224f4ca99453523f0867256143532f6ba64526961e5c3c0d343
description: As an analyst implementing Tableau Agent in Tableau Next, you play an integral role in getting the agent to work well for your organization. Successfully enabling conversational analytics in Tableau Next includes five major phases.
products:
  - Tableau Next
release: "264"
---
# Plan Your Tableau Agent Implementation for Conversational Analytics

As an analyst implementing Tableau Agent in Tableau Next, you play an integral role in getting the agent to work well for your organization. Successfully enabling conversational analytics in Tableau Next includes five major phases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Starting in July '26, Agentforce for Analytics in Tableau Next is now called Tableau Agent. Concierge: Analytics Q&A is now referred to as the conversational analytics capability in Tableau Agent and is enabled using the Data Analysis subagent in the Analytics and Visualization template. As we transition to these new terms, you may see a mix of the new and old terms in our documentation and products.

**Phase 1** [Define how Tableau Agent can help you do your work](https://help.salesforce.com/s/articleView?id=analytics.tua_ai_concierge_plan.htm&release=264.0.0&type=5 "Think of your day-to-day experience as an analyst. What inquiries about data do you find yourself answering frequently? What questions and answers do you wish an agent could handle for you?")

**Phase 2** [Set up Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_ai_concierge_plan.htm&release=264.0.0&type=5 "In this phase, you'll configure users, turn on organization features, and create and activate an agent for analytics and visualizations in Tableau Next.")

**Phase 3** [Make your semantic model AI-ready to provide context for Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_ai_concierge_plan.htm&release=264.0.0&type=5 "In this phase, you'll follow best practices and use tools available in the Semantic Model Builder to get the semantic model ready for use with an analytics agent.")

**Phase 4** [Optimize, test, and calibrate the semantic model to work with Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_ai_concierge_plan.htm&release=264.0.0&type=5 "Implementation is an iterative process rather than a linear one. During every step of defining and refining the semantic model, use the feedback available in the Semantic Model Builder to check your results, review your assumptions, ask new questions, make adjustments, and try again. As you fine-tune your approach, each improvement can help lead to better accuracy and responses.")

**Phase 5** [Progressively roll out Tableau Agent to your organization](https://help.salesforce.com/s/articleView?id=analytics.tua_ai_concierge_plan.htm&release=264.0.0&type=5 "When you are done with the testing phase, start progressively rolling out Tableau Agent in your organization to learn more about the actual questions that people ask—not just what you thought they'd ask.")

## Define how Tableau Agent can help you do your work

Think of your day-to-day experience as an analyst. What inquiries about data do you find yourself answering frequently? What questions and answers do you wish an agent could handle for you?

As the analyst, you're the expert on your data, your business, and the types of questions an analytics agent must answer. Think of Tableau Agent in Tableau Next as a junior analyst who you're mentoring. The time you put into gathering use cases, getting the right data, enriching your semantic models, and providing context for the agent will make this analytics agent a highly valuable asset that ultimately ends up saving you time in the future.

Before you turn it on, consider the best use for Tableau Agent in your business. The Data Analysis subagent that powers Tableau Agent is highly effective at exploring and answering "what" and "why" questions about data. It can answer the most commonly asked data questions and save time for your analysts.

1. Identify common analytics questions for the agent. Tableau Agent is best suited to answer general analytical questions about your data.
    
    - Trends: Questions about growth or changes over time, often broken down by region, portfolio, or product line.
    - Rankings and KPIs: Queries to rank performance, such as identifying the best-performing campaigns or sales representatives.
    - Comparisons: Analyzes how different factors, like products or accounts, contribute to deals compared to previous periods.
    - Breakdowns: Explores how the total is broken down by different categories.
    - Follow-up Reasoning: Ask a series of sub-questions to drill deeper into an analysis.
2. Collect and create a list of example test questions (utterances) for Tableau Agent. What are common business questions your organization must be able to ask about data? Gather questions from business users, use your own experience, or have an LLM generate a list of likely queries.
3. Determine the data you need for the questions and use cases you have chosen. This process includes making sure you are connected to the data you need in Data 360. The data may require some transformation, either in the source data (for example, Snowflake) or in Data 360.

## Set up Tableau Agent in Tableau Next

In this phase, you'll configure users, turn on organization features, and create and activate an agent for analytics and visualizations in Tableau Next.

1. Configure Tableau Next for Agentforce and AI. This step includes enabling Tableau Next, Einstein, and Agentforce and assigning user permission sets.
2. Turn on settings for agentic analytics in Tableau Next. These settings make the Analytics and Visualization agent template and its topics and actions available in Agentforce.
    
    Optionally turn on settings to support building an AI-ready semantic model.
3. Create an agent with the Analytics and Visualization V2 template in Agentforce Studio.

For detailed steps on this phase, see [Set Up Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm&language=en_US) and [Create a Tableau Agent for Conversational Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_data_analysis_subagent.htm&language=en_US).

## Make your semantic model AI-ready to provide context for Tableau Agent

In this phase, you'll follow best practices and use tools available in the Semantic Model Builder to get the semantic model ready for use with an analytics agent.

Your goal in designing the semantic model is to provide business context for the agent, and to make it easy to explain questions, answers, and the semantic model without assistance. If a human analyst who is new to the semantic model can understand it without assistance, Concierge will likely be able to do the same.

1. Become familiar with the concepts in [Design a Semantic Model for AI-Readiness](https://help.salesforce.com/s/articleView?id=analytics.tua_ai_sm_design.htm&language=en_US). This topic describes best practices to consider when building a semantic model.
2. If you haven't already, add and build a semantic model in Tableau Next. This includes adding data model objects (DMOs) and relationships, either manually or with AI assistance. If needed, create calculated fields. You can do this manually, or with AI assistance using Einstein or Data Pro in the Semantic Model Builder.
3. Define metrics in the semantic model for high-impact KPIs and highly-used calculated fields or field measures. Also, review any visualizations, dashboards, and metrics you have created in Tableau Next based on the semantic model.
4. Add descriptions to reduce ambiguity in objects and calculated fields. You can do this manually, or using AI-generated descriptions.
5. Add business preferences to define business-specific knowledge within the semantic model.
6. Enable the semantic model for use with an analytics agent created from the Analytics and Visualization template. This step is required to be able use the analytics agent.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note Admins can create fallback lists of semantic models per agent for scenarios where the semantic context isn't clear. For more information, see [Set Up Agent Scoping for Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agent_scoping.htm&language=en_US).

For detailed steps on this phase, see [Build an AI-Ready Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.tua_ai_build_guide.htm&language=en_US).

## Optimize, test, and calibrate the semantic model

Implementation is an iterative process rather than a linear one. During every step of defining and refining the semantic model, use the feedback available in the Semantic Model Builder to check your results, review your assumptions, ask new questions, make adjustments, and try again. As you fine-tune your approach, each improvement can help lead to better accuracy and responses.

The Semantic Model Builder can offer suggestions for optimizing different parts of the model. Manual testing helps you determine if the model is complete and generates the queries you are expecting. Q&A Calibration makes it easier to test questions in Tableau Agent and create a list of verified questions to improve agent accuracy.

During this phase, optimize, test, and refine the semantic model to recognize questions and provide meaningful answers about the data using Tableau Agent. The goal of this process is to improve the accuracy of responses through a continuous cycle of testing and refinement.

- Use [Semantic AI Model Optimization (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_model_opt.htm&language=en_US) suggestions to improve semantic model health. This tool runs a series of automated checks against your semantic model and calculates an overall model health for AI-readiness.
- Use [Q&A Calibration](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_qa_calibration.htm&language=en_US) to test questions in Tableau Agent and classify responses as Verified or Inaccurate. Where a response is inaccurate, investigate the reasons suggested by Q&A Calibration. You can also review the query logic used for the response. What query did it use? What parts of the query are wrong? Next, you can calibrate your model using the suggested calibrations, tailored to your questions. Calibrations include adding or updating business preferences, fields, and calculations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note You must have analysts and administrator permissions to use Semantic AI Model Optimization and Q&A Calibration.

As you make changes to the semantic model, test questions again in Tableau Agent and continue testing and updating until you get the responses you expect.

For detailed steps on this phase, see [Optimize and Test the Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.tua_ai_optimize_model.htm&language=en_US).

## Progressively roll out Tableau Agent in your organization

When you are done with the testing phase, start progressively rolling out Tableau Agent in your organization to learn more about the actual questions that people ask—not just what you thought they'd ask.

1. Start with 2-5 coworkers who enjoy testing analytics software solutions in your organization. For example, start with your analyst colleagues. Note what questions they ask the agent and how it answers. Are the answers Tableau Agent provides useful?
2. Expand your set of test questions over time as you see the types of questions real users are asking.
    
    As you continue to test and get improved results, try a pilot with 20-50 people in your organization. Continue to monitor the questions, and test and calibrate the semantic model.
    
    Add common questions with accurate responses to Q&A Calibration and mark them as Verified. This helps the agent learn and respond to similar questions more accurately, in language that is tailored to your organization.
3. When you feel confident about how Tableau Agent is performing, try rolling it out to an entire group or department, and then the whole organization.
    
    As you roll out Tableau Agent, give your users guidance and context to help them be successful when asking questions. Educate them about what kinds of questions they can ask and what types of questions aren't supported. For more information, see [Ask Questions with Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&language=en_US) and [Supported Questions and Surfaces for Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_surfaces_questions.htm&language=en_US).