---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96d44e7805dea4139a0def7a08148080f0837ad37aedd123a1625d0efc340f33
title: "Skills Reference for Salesforce in Claude: Marketing"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/claude_marketing_skills_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.claude_marketing_skills_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f020a05bce10d72682df0f7f9973a7a14b36fbe432b7bb291d506897c35242d2
description: Find the right Marketing skill for planning campaigns, drafting content, and building segments in Salesforce in Claude. Skills are grouped by what you want to do, with an example request for each.
products:
  - Platform
release: "264"
---
# Skills Reference for Salesforce in Claude: Marketing

Find the right Marketing skill for planning campaigns, drafting content, and building segments in Salesforce in Claude. Skills are grouped by what you want to do, with an example request for each.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires Claude Team or Claude Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Use of Salesforce in Claude is subject to the Order Form Supplement for AIforce Software at [https://www.salesforce.com/company/legal/](https://www.salesforce.com/company/legal/).

Skills are prebuilt prompts that specify exactly what data to pull and what action to take. Claude automatically matches your request to the right skill. You don't need to know a skill's name, but you can run a skill directly by typing "/" followed by the skill ID. See [How Skills Work in Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.how_skills_work.htm&release=264.0.0&type=5 "Learn how skills automatically match your requests to the right action in Salesforce in Claude.").

These skills require Marketing Cloud Next with the Marketing Cloud Advanced add-on. Each skill works only with the marketing features that your org has licenses for and that you have access to.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Skills marked with an asterisk (\*) can create and update records. Your admin decides whether Salesforce in Claude can change records. See [How Record Creation and Updates Work in Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.salesforce_in_claude_record_crud.htm&release=264.0.0&type=5 "Learn how record creation, editing, permissions, and validation rules function when managing records in Salesforce in Claude.").

Jump to category:

- [Campaign Execution](#claude_marketing_skills_ref__campaign_execution)
- [Content and Journey Generation](#claude_marketing_skills_ref__content_and_journey_generation)
- [Segmentation and Activation](#claude_marketing_skills_ref__segmentation_and_activation)

## Campaign Execution

  
| Skill | What It Does | Try Asking |
| --- | --- | --- |
| Build an Agentic Campaign (`agentic-campaign-create`) | Draft a goal-based Agentic Campaign in Marketing Cloud Next from a goal, channel (email or SMS), audience, content, budget, and dates. | Build a campaign to grow repeat purchases. |
| Review the Campaign Calendar (`marketing-calendar`) | View a marketing timeline that shows upcoming campaign launch dates, events, scheduled sends, and flows. Identify over- and under-utilized periods and audience overlap. | What's on the campaign calendar? |
| Review Campaign Performance (`campaign-performance`) | Review how a completed campaign or send performed against a goal or benchmark. List the top campaign drivers, find the metric or dashboard that answers a question, identify at-risk or expansion-ready customer groups, or draft a readout. | How did the Black Friday campaign do? |
| Plan a Campaign (`campaign-plan`) | Plan a campaign and prepare it for launch. Review the audience, brief, timeline, conflicts, budget, benchmark, and go or no-go decisions. | Plan a campaign for Black Friday. |
| Check Active Campaign Health (`campaign-pulse`) | Check the health of a live campaign. View deliverability data, marketing flows that didn't complete, segment activations, data freshness, and Marketing Intelligence spend pacing. Rank items as Healthy, Stale, or Broken and provide a fix for each issue. | Is anything wrong with my live campaigns? |
| View a Daily Marketing Briefing (`marketing-check-in`) | Show a briefing that covers marketing flows that produced errors, campaigns due today or this week, draft briefs awaiting review, email bounces and complaints, message failures, and opt-outs. Rank each item by urgency and provide a next step. | Which marketing items need my attention? |

## Content and Journey Generation

  
| Skill | What It Does | Try Asking |
| --- | --- | --- |
| Find Existing Content (`content-source`) | Find emails, templates, landing pages, images, forms, and mobile messages (SMS, RCS, WhatsApp, push) in Salesforce CMS and brand content. Rank results by fit and performance. | What emails do we already have for Cyber Monday? |
| Draft Campaign Content (`content-draft`) | Draft a message (email, SMS, push, RCS, or WhatsApp), landing page, sign-up form, or preference center from a brief, brand voice, and sourced assets. | Draft an email for the Cyber Monday sale. |
| Personalize Content (`content-personalize`) | Personalize a message by including merge fields, fallbacks, conditional blocks, loops, or lookups. Use Unified Individual objects, the Data Graph, marketing objects, or CRM records as the source. | Add a first-name merge field to this email. |
| Validate Content (`content-validate`) | Run a channel-aware test on any email, SMS, push, RCS, WhatsApp message, page, or form. Review links, merge fields, accessibility, compliance, and sender setup. Provide a Go or No-go verdict. | Is this email ready to send? |
| Build a Marketing Flow \* (`marketing-flow-build`) | Build a marketing flow as a draft from a structure that you describe. For existing flows, edit them to add a stage, wait, path, or audience. | Build a welcome flow with three emails. |

## Segmentation and Activation

  
| Skill | What It Does | Try Asking |
| --- | --- | --- |
| Create an Actionable List (`actionable-list-build`) | Review or build a list of leads or contacts. See who's on a list and when each entry changed. Build a new list from record IDs, email addresses, or CRM criteria. | Who's on my Black Friday VIP list? |
| Build a Calculated Insight (`calculated-insight`) | Build a calculated insight in Data 360 SQL and check it against a sample of your data. Explore existing insights to discover their dimensions, measures, freshness, and usage. | What calculated insights do we have? |
| Manage Marketing Objects \* (`marketing-object-build`) | Build a marketing object to store data for your campaigns. Add fields or load data into an existing marketing object. | Store my campaign data. |
| Create a Segment \* (`segment`) | Explore or build Data 360 segments. Review each segment's criteria, size, last refresh date, and last activation date. Identify stale or duplicate segments and overlaps between segments. Build a segment from plain-language criteria. | Which segments are stale? |