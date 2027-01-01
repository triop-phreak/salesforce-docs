---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a8f51e2df1716bae83f6cca211e8b0f1354f36c4bb25a0bb39298b68a04ad1c
title: Call Coaching Setup with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ci_call_coaching_headless_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ci_call_coaching_headless_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 912e9d99b3cb82a3950f680d096c4c76a9cbbedcc196c4d83f7596b48eb7de0f
description: Set up and configure the Call Coaching feature for your sales org conversationally. With Call Coaching, your sales teams can track key competencies to standardize coaching. After you’ve set everything up, AI call coaching does all the scoring for your video call recordings. Instead of configuring measures manually, admins can enable Call Coaching and create coaching competencies conversationally to ensure they are thorough and meet best practices.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Call Coaching Setup with AI Tools

Set up and configure the Call Coaching feature for your sales org conversationally. With Call Coaching, your sales teams can track key competencies to standardize coaching. After you’ve set everything up, AI call coaching does all the scoring for your video call recordings. Instead of configuring measures manually, admins can enable Call Coaching and create coaching competencies conversationally to ensure they are thorough and meet best practices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Agentforce for Sales</td></tr></tbody></table>

## Scenario

A sales manager at your institution wants to create and track different competencies for sales teams. To accomplish that without navigating setup steps manually, the manager (with Salesforce admin access) can use a skill that sets up Call Coaching conversationally and headlessly. The coding agent evaluates org settings, turns on Call Coaching, and helps configure and activate coaching competencies with manager approval.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion. For more information, see [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

## Requirements

- Agentforce for Sales and Momentum. The agent checks for Agentforce for Sales and lets you know if your org doesn’t have it. It also checks whether Momentum or Einstein Conversation Insights is enabled, and suggests that users enable it to use Call Coaching. It does not enable these features automatically, deferring to the user on enabling the features.
- Claude Code connected to the Headless 360 MCP Server (Beta) with access to Education Cloud setup skills. For Agentforce Vibes, no installation is required. Agentforce Vibes installs, enables, and updates AI Skills automatically. You can manage them from the Skills page, under Toolkit, in Agentforce Vibes. For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

## Suggested Technology and Experience

Recommended for Salesforce admins who are comfortable with Setup and with running a coding agent against a connected org. No prior experience with a specific skill is required.

## Related Documentation

- [Call Coaching](https://help.salesforce.com/s/articleView?id=sales.ci_call_coaching.htm&language=en_US)
- [Set Up Call Coaching](https://help.salesforce.com/s/articleView?id=sales.ci_call_coaching_setup.htm&language=en_US)

## Agentic Tips

- Describe your goal in your own words. For example:
    - "Set up Call Coaching for our new sales reps."
    - "I want to track things like objections and closing effectiveness for my sales teams."
- Have the agent explain before it acts. The agent describes what each feature does and lists a domain's sub-features. You decide which to include before anything changes.
- Approve each change. The agent pauses for your confirmation before configuring a feature. Read operations require no approval, but setup and configuration do.

## Design Considerations

- You can always manually configure competencies, or make changes at a later time. The agent configures automated features and lists any manual follow-up tasks in the summary.
- The agent configures native Call Coaching features. It doesn't create custom objects or fields, deploy packages, or migrate data.

## Set Up Call Coaching with a Coding Agent

Describe your company's priorities to a coding agent to configure and activate the right coaching competencies for your team.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Agentforce for Sales</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To run setup skills through a coding agent: | Customize Application |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

Before you start:

- [Prepare your org](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&type=5&language=en_US) and [register your agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm&type=5&language=en_US) in the Headless Toolkit App. The Headless Toolkit App helps you manage the third-party agents that connect to your Salesforce org. When you register a third-party agent, the app sets up an external client app (ECA) for you. You also get Agentic Security, which helps you identify, scope, and review that agent’s activity. Registration also gives the agent access to Salesforce tools, such as the Salesforce MCP Server and Metadata Grounding MCP, that it needs to work in your org.
- Activate the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- [Connect your coding agents.](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

Then, configure Call Coaching.

1. Tell the agent to set up Call Coaching.
2. Review any steps or prerequisites the agent informs you that you need to take first.
3. Confirm that you want to enable Call Coaching.
4. Choose to either activate out-of-the-box competencies or create your own.
5. Describe the skills and competencies that you want your sales reps evaluated on and iterate on the prompts with the agent until you are satisfied with the result.
6. Confirm the activation of the coaching competencies.

## Out-of-the-Box Coaching Competencies

The following coaching competencies are available out-of-the-box for your teams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Agentforce for Sales</td></tr></tbody></table>

Coaching Competencies   
| Coaching COmpetency | Description | Scoring details |
| --- | --- | --- |
| Active Listening Skills | Evaluate the rep's active listening behaviors throughout the call. Look for reflective statements, paraphrasing of customer concerns, avoidance of interruptions, and follow-up questions that build on what the customer shared. | Score based on how fully the rep engaged with and incorporated the customer's input. |
| Relationship Building | Evaluate the rep's use of personalization, active listening, and empathy. Look for moments where the rep referenced prior conversations, showed genuine interest, or matched the customer's communication style. | Score based on warmth and authenticity. |
| Discovery Questioning | Evaluate the quality and depth of discovery questions asked by the rep. Look for open-ended questions that explore business challenges, budget, timeline, and decision-making process. | Score based on how effectively the rep uncovered actionable insights. |
| Objection Handling | Evaluate how the rep responded to objections. Look for acknowledgment of the concern, clarifying questions, reframing responses, and evidence-based answers. | Score based on how effectively the rep turned objections into opportunities. |
| Value Proposition Focus | Evaluate whether the rep tailored the product or service presentation to the customer's stated needs. Look for clear benefit articulation, use of relevant examples, and avoidance of irrelevant features. | Score based on relevance and clarity of the value proposition. |
| Closing Urgency | Evaluate whether the rep attempted to close or set a concrete next step. Look for trial closes, direct asks, and clear articulation of urgency and the next milestone. | Score based on the quality and assertiveness of closing attempts. |