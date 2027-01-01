---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a2eae2fc18cd9e1447a3497eb1d1f5e1b35908d289826e6c07e1f1f762487fa
title: Plan and Implement Your AI Project
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_plan_implement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_plan_implement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dda3ed3b3bcef7d6ae611d24d15e5f933824f737b9690e364a6309babc4d157
description: Now that you’ve identified your first AI project, it’s time to start preparing for a successful project launch.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Plan and Implement Your AI Project

Now that you’ve identified your first AI project, it’s time to start preparing for a successful project launch.

These steps provide the basic framework for planning an AI project. For a more detailed and example-driven explanation of the process, review the [AI + Data: Project Planning module](https://trailhead.salesforce.com/content/learn/modules/ai-data-project-planning) on Trailhead.

## Identify Project Stakeholders and Goals

Project stakeholders are people who have an interest, influence, or impact on the project. Keep in mind that your project stakeholders are typically different from strategic, company-wide stakeholders for AI, although there might be a little overlap. Project stakeholders are dedicated to the implementation of that specific AI project, while strategic stakeholders manage the company-wide AI strategy.

Additionally, define the project success metrics. Aim to define a SMART goal: specific, measurable, achievable, relevant, and time-bound. For example, the objective for a customer service project might be to reduce the average case handling time by 20%, and the objective for a sales project might be to increase upsell conversion rates by 10%.

## Consider the Technical Requirements

When you’re getting started on an AI initiative, it’s essential to assess the technical requirements of the project. Here are some of the questions to ask.

- What type of AI does the project require? Predictive, generative, or both?
- Does this solution need to integrate with other systems?
- Are there any out-of-the-box solutions you can use and customize, or do you need to build it yourself?
- If you choose to build it yourself, does your organization have the right in-house skills?
- What models, programming languages, frameworks, libraries, and tools will you use?
- How will you balance the trade-offs between accuracy and speed, complexity and simplicity, and innovation and cost?

If you’re building your project in Salesforce, you must have Data 360 and Einstein Generative AI enabled in your org.

## Identify the AI Solution

Identify which AI features can help move your project toward its goals. Then review the feature documentation to see whether the solution needs some customization in order to complete your goals. Examples of customization include:

- Updating prompt templates to include specific data fields
- Updating a flow to link into your Salesforce org’s processes

Use your best effort in this exercise, but keep in mind that, to achieve the business results you want, many AI solutions require some iterative refinement after the implementation. Include extra time for these refinements in the testing phase of development.

After you have your expected implementation steps, build out the project timeline. Include time for testing, and designate a pilot stage.

#### See Also

- [_Trailhead_: AI + Data: Project Planning](https://trailhead.salesforce.com/content/learn/modules/ai-data-project-planning)
- [_Trailhead_: AI Strategy](https://trailhead.salesforce.com/content/learn/modules/ai-strategy)