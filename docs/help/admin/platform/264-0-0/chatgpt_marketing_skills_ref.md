---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6284b0d1834166bfe91653c21b86f751c087b26644bb419fd3a51ba69040054
title: "Skills Reference for Salesforce in ChatGPT: Marketing (Beta)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/chatgpt_marketing_skills_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.chatgpt_marketing_skills_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 958fe42935c60eb74e3b418352081a9fd8b15394a35ce4b2164c6b747ce5f71a
description: Find the right Marketing skill for planning campaigns, drafting content, and building segments in Salesforce in ChatGPT. Skills are grouped by what you want to do, with an example request for each.
products:
  - Platform
release: "264"
---
# Skills Reference for Salesforce in ChatGPT: Marketing (Beta)

Find the right Marketing skill for planning campaigns, drafting content, and building segments in Salesforce in ChatGPT. Skills are grouped by what you want to do, with an example request for each.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires ChatGPT Business or ChatGPT Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in ChatGPT is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

ChatGPT matches your request to the right skill. To learn how, see [How Skills Work in Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_how_skills_work.htm&release=264.0.0&type=5 "Skills are built-in instructions that tell ChatGPT what Salesforce data to access and what to do with it. Ask in your own words, and ChatGPT picks the right skill.").

Skills marked with an asterisk (\*) can create or update records. If your admin requires approval, ChatGPT asks you to confirm before it makes a change. For supported objects and validation, see [How Record Creation and Updates Work in Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_record_crud.htm&release=264.0.0&type=5 "Learn how permissions, validation rules, and approval settings apply when Salesforce in ChatGPT creates and updates records.").

Jump to category:

- [Campaign Execution](#chatgpt_marketing_skills_ref__campaign_execution)
- [Content and Journey Generation](#chatgpt_marketing_skills_ref__content_and_journey_generation)
- [Segmentation and Activation](#chatgpt_marketing_skills_ref__segmentation_and_activation)

## Campaign Execution

  
| Skill | What It Does | Try Asking |
| --- | --- | --- |
| Build an Agentic Campaign (`agentic-campaign-build`) | Draft a goal-based Agentic Campaign in Marketing Cloud Next from a goal, channel (email or SMS), audience, content, budget, and dates. | Build a campaign to grow repeat purchases. |
| Review the Campaign Calendar (`campaign-calendar`) | View a marketing timeline that shows upcoming campaign launch dates, events, scheduled sends, and flows. Identify over- and under-utilized periods and audience overlap. | What's on the campaign calendar? |
| Review Campaign Performance (`campaign-performance`) | Review how a completed campaign or send performed against a goal or benchmark. List the top campaign drivers, find the metric or dashboard that answers a question, identify at-risk or expansion-ready customer groups, or draft a readout. | How did the Black Friday campaign do? |
| Plan a Campaign (`campaign-plan`) | Plan a campaign and prepare it for launch. Review the audience, brief, timeline, conflicts, budget, benchmark, and go or no-go decisions. | Plan a campaign for Black Friday. |
| Check Active Campaign Health (`campaign-pulse`) | Check the health of a live campaign. View deliverability data, marketing flows that didn't complete, segment activations, data freshness, and Marketing Intelligence spend pacing. Rank items as Healthy, Stale, or Broken and provide a fix for each issue. | Is anything wrong with my live campaigns? |
| View a Daily Marketing Briefing (`marketing-daily`) | Show a briefing that covers marketing flows that produced errors, campaigns due today or this week, draft briefs awaiting review, email bounces and complaints, message failures, and opt-outs. Rank each item by urgency and provide a next step. | Which marketing items need my attention? |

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
| Build a Calculated Insight (`calculated-insight-build`) | Build a calculated insight in Data 360 SQL and check it against a sample of your data. Explore existing insights to discover their dimensions, measures, freshness, and usage. | What calculated insights do we have? |
| Manage Marketing Objects \* (`marketing-object-build`) | Build a marketing object to store data for your campaigns. Add fields or load data into an existing marketing object. | Store my campaign data. |
| Create a Segment \* (`segment-build`) | Explore or build Data 360 segments. Review each segment's criteria, size, last refresh date, and last activation date. Identify stale or duplicate segments and overlaps between segments. Build a segment from plain-language criteria. | Which segments are stale? |