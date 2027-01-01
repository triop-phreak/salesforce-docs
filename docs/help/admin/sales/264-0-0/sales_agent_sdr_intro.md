---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec569f8378a4800168091ab0bcc0dd84ef89eb07ea10101aa235055bbdfcc29d
title: Agentforce Engagement Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 256b2aa2cd7d5597642d20302a3986699e571b55dc8fba132c69db63f6f79856
description: Built on the Salesforce trusted AI platform, Agentforce Engagement is an autonomous agent that helps you scale your top of funnel efforts, streamline prospect qualification, and generate pipeline around the clock. By handling initial outreach, follow-up, answering questions, and meeting booking, an Engagement agent gives sales reps more time to nurture relationships.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Agentforce Engagement Overview

Built on the Salesforce trusted AI platform, Agentforce Engagement is an autonomous agent that helps you scale your top of funnel efforts, streamline prospect qualification, and generate pipeline around the clock. By handling initial outreach, follow-up, answering questions, and meeting booking, an Engagement agent gives sales reps more time to nurture relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and Einstein for Sales.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note The Agentforce Lead Nurturing name has changed to Agentforce Engagement. The new name better describes the work the agent does to nurture existing prospects and differentiates it from the Agentforce Lead Generation agent template.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_tip.png)

Tip This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&type=5&language=en_US).

For a video overview, see [Scale Your Sales Funnel with Agentforce Engagement](https://salesforce.vidyard.com/watch/K5TArfU5FpkWYUvpBL82cv).

By default, you can add up to 20 sales agents in Salesforce. If you need more agents, contact Salesforce Support.

The agent can significantly increase your pipeline by

- Sending customized initial outreach emails to prospects using data from the lead, contact, or person account record
- Following up with a nudge email when needed
- Answering specific questions from prospects using information from your company
- Handing off interested prospects to sales reps to book a meeting
- Handling off-topic replies from prospects
- Handling prospect email opt-out requests
- Answering prospect questions with responses grounded in your company data

An Engagement agent acts as a user in your organization, with its own user record and specific permissions that allow it to function as an autonomous agent. Agents use a special Sales Enagagement cadence to plan and track their email outreach efforts.

Your Engagement agent can work around the clock, initiating contact with prospects on a schedule you set. The agent generates a customized initial email based on the prospect record details. For increased authenticity and prospect engagement, you can set the agent to send its emails using the prospect record owner’s email address and signature by turning on Send as Seller in agent Setup. To let users approve all agent-generated emails before they are sent, turn on Require Manual Approval in agent Setup

If a prospect doesn’t reply, the agent sends a follow-up. When a prospect replies, the agent detects whether they’re interested, sends a response containing a meeting link from the record owner’s calendar, and copies the sales rep.

When prospects respond with a question, the agent can provide specific answers generated from product and service literature you upload in Setup or in Agentforce Builder. Sales reps can also see past and upcoming emails in the Activity Timeline of the lead.

You can assign prospects to the agent in three ways.

- Assignment rules in the Engagement agent settings in Setup and Agentforce Builder. These rules are global and apply to all leads.
- Automated Actions created by either a sales rep or manager. These rules apply to prospects owned by the rep, their manager, or the manager’s subordinates. The agent includes a pre-built automated action to get you started.
- The Assign to Agent action on lead, contact, and person account detail pages and list views.

All Engagement agent email activity appears in the Activity Timeline of prospects assigned to the agent. To see aggregated agent activity, create reports based on the Email Message object and filter by user. If Review Before Send is on, prospect owners can review and edit agent emails in the Activity Timeline or the Agentforce Engagement Control Center.

When an assignment rule, an automated action, or a sales user assigns a prospect to an agent, the record owner doesn’t change. The agent adds the prospect to a special Sales Engagement cadence for Agentforce Engagement. This cadence consists of email outreach steps performed by the agent using Agent Actions.

## Required Features

Engagement agents use several Sales features to do their prospecting work.

- Sales Cloud: provides the foundation for prospect outreach, including lead, contact, and person account records
- Sales Engagement: engages prospects with planned prospect outreach cadences. Engagement agents use a special Sales Engagement cadence to perform and track their prospect outreach.
- Einstein Activity Capture: keeps data between Salesforce and the agent’s email client and calendar apps up to date
- Agentforce: chooses which actions to take and drafts emails
- Einstein Generative AI: drafts emails and creates summaries
- Salesforce Email Productivity: provides Outlook and Gmail integration and performs email tasks
- Automated Actions: adds, removes, and manages prospects in outreach cadences
- Data 360: provides auditing, feedback, the Einstein Trust Layer, Resource Augmented Generation, and analytics

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note If Activity 360 Reporting is on, Agentforce Engagement doesn’t work.