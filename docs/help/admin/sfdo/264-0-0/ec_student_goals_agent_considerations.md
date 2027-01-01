---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2614632056a50ccf353fd9fde6f99f01ccbea471fbe079667c1f2da3c8d04ac
title: Student Goals Agent Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_student_goals_agent_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_student_goals_agent_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f61ecef99ea893741e7750f6df801369378ca84e34acbc98ba7b8c3ee750f18
description: To use Student Goals Agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Education
release: "264"
---
# Student Goals Agent Considerations

To use Student Goals Agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and the applicable Agentforce add-on license.</td></tr></tbody></table>

## Non-Deterministic Nature of AI

The Student Goals Agent uses generative AI, so it may produce varied responses for the same input, even within the same session. This variability is an inherent feature of large language models. It is crucial to communicate this to students upfront so they understand that the agent's suggestions aren't fixed or absolute. This sets realistic expectations and prevents reliance on a single, definitive answer.

## Responsible Use of Student Data

The agent leverages specific student attributes to provide personalized recommendations, including but not limited to:

- Academic Data: Major, GPA, academic standing, year of study, first-generation status, and dual-degree enrollment.
- Engagement Data: Membership in campus groups and involvement activities.
- Self-Reported Information: Results from career, preference, and personality assessments.

Before deployment, universities must:

- Ensure Transparency: Clearly inform students what data is being used, why it's being used, and how it informs the agent's recommendations.
- Update Disclosures: If any modifications are made to the prompt grounding flow, the data use policy must be updated to reflect these changes.
- Provide Control: Give students the option to opt out or seek clarification on their data's use.

## Recommendations Are Guidance, Not Directives

Remind students that the agent's suggestions are intended to be a starting point for exploration, not a prescriptive plan.

- They aren't obligated to accept any recommendation
- Critical thinking is encouraged, and they should evaluate the relevance and value of all suggestions.
- The agent isn't a substitute for human advisors, mentors, or counselors. Encourage students to always discuss significant goals and plans with human experts.

## Establish Clear Usage Boundaries

To ensure the agent is used effectively and safely, universities should establish and communicate clear guidelines.

- A concise onboarding guide that explains the agent's purpose.
- Examples of appropriate queries and use cases.
- A clear statement that the tool is a supplemental aid, not a replacement for human guidance.

## Handling Sensitive and Vulnerable Interactions

Given its direct interaction with students, the agent may encounter sensitive topics, such as:

- Self-harm or suicidal ideation
- Inappropriate, aggressive, or concerning language
- Mentions of emotional distress

Universities should proactively manage these risks.

- [Enable audit trails](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&language=en_US): Monitor usage patterns, tag frequencies, and trace individual sessions in the Command Center.
- Implement Custom Safety Workflows: While Agentforce has a built-in TRUST layer, institutions should create their own custom workflows to address specific campus needs.
- Define Clear Escalation Protocols: Establish a clear protocol for routing high-risk interactions to appropriate human support, such as a campus mental health team or crisis counselor.
- Communicate AI's Limitations: Be transparent with students that the agent cannot provide professional help in crisis situations.

## Promoting Student Awareness and Informed Use

To empower students to use the agent responsibly, encourage them to:

- View the agent as a co-pilot, not a final authority
- Seek diverse human perspectives when interpreting and acting on AI recommendations
- Use the tool as a starting point for deeper advising conversations with academic advisors, career counselors, and mentors

## Language and Locale Support

Student Goals Agent supports the languages and locales supported on the Salesforce generative AI platform, as described in [Einstein Generative AI Supported Languages and Locales](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_languages.htm&language=en_US).

## Large Language Model Support

Student Goals Agent supports the models supported on the Salesforce generative AI platform, as described in [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US).

## Einstein Trust Layer Service Support

Student Goals Agent supports the Trust Layer services provided on the Salesforce generative AI platform, as described in [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&language=en_US). Ask your system administrator about which Einstein Trust Layer services are enabled in your org and available for Student Goals Agent.

## Usage Types Billed By Student Goals Agent

Student Goals Agent uses generative AI and Data Cloud to ingest, store, and process data. You’re billed in these categories when you use Student Goals Agent. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_tip.png)

Tip This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org’s usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US).

   
| Digital Wallet Card | Usage Type | Description | Notes |
| --- | --- | --- | --- |
| Flex Credits | Standard Action | Usage is determined by the number of standard agent actions. See [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US). | Applies to authenticated and unauthenticated Student Goals Agent interactions. |

When you use Student Goals Agent, credits can be consumed in usage types on other consumption cards by related features such as [Agentforce Data Library or Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&language=en_US).