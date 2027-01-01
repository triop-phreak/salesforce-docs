---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e71c20839bedaae597022abe0431b58bb83d9f3405622c8232ec393d19e83b3
title: Track Conversational Campaign Engagement with Conversation Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_conversation_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_conversation_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 965090fd1bc951a007c8ae8036171da15837d44d1a24176ebc13c61e7e410409
description: Conversation Insights shows how recipients reply to two-way campaign messages across Email, SMS, WhatsApp, and Rich Communication Services (RCS). Review the unique reply rate against deliveries and the number of conversations the campaign started.
products:
  - Marketing
release: "264"
---
# Track Conversational Campaign Engagement with Conversation Insights

Conversation Insights shows how recipients reply to two-way campaign messages across Email, SMS, WhatsApp, and Rich Communication Services (RCS). Review the unique reply rate against deliveries and the number of conversations the campaign started.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

Two-way campaigns invite recipients to reply to a message. Conversation Insights measures that campaign engagement. The Conversation Insights dashboard is available on the Performance tab of every campaign.

A conversation is the back-and-forth that starts when someone replies to a campaign message, including messages handled by an agent or a human representative.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note For campaigns that aren’t two-way, reply and conversation metrics don’t show values.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_important.png)

Important Agentforce Session Tracing can be turned on for only one business unit. Conversation Insights appears only in that business unit. The dashboard doesn’t appear in other business units even if reply rate and total conversation data exist there.

Escalated and deflected conversations, top topics, and top actions count only agentic conversations—conversations handled by an agent. Other conversations include everything that isn’t escalated or deflected, including conversations with no agent. The remaining metrics count all conversations.

## Conversation Insights Metrics

- Replies: The number of inbound replies to campaign messages, excluding unsubscribe requests and automatic replies.
- Reply rate: The percentage of unique delivered messages that received at least one reply. Multiple replies to the same message count once. Unsubscribe requests and automatic replies aren’t included. For example, eight unique messages are delivered. Recipients reply to two of them, and one recipient sends a second reply to the same message. The reply rate is 25% (2 / 8), not 37.5% (3 / 8).
- Total conversations: The number of unique conversations from the campaign, including both agentic and non-agentic conversations.

On the dashboard, use the channel and date range filters to view metrics for Email, SMS, WhatsApp, RCS, or all supported channels.

- **[View Conversation Insights for a Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_conversation_insights_view.htm&release=264.0.0&type=5)**  
    Open Conversation Insights from a campaign’s Performance tab. Filter by channel and date range.

#### See Also

- [Tools for Tracking and Reporting on Campaigns](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_reporting_ref.htm&release=264.0.0&type=5 "Marketing Cloud Next offers tools to help you monitor and track campaign success over time.")
- [Campaign Record vs. Flow Canvas](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_ref.htm&release=264.0.0&type=5 "A campaign record includes a detailed summary for each flow that's designed to reflect certain elements from the Flow Builder canvas. Some features and settings that appear in Flow Builder aren't available on the campaign, and vice versa. A campaign also includes a comprehensive overview to help you keep tabs on campaign content across flows, and monitor campaign performance.")
- [Conversational Email in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_conversational_email.htm&release=264.0.0&type=5 "Conversational Email enables two-way email engagement directly from Marketing Cloud Next. Instead of sending one-way broadcast emails, you can configure messages that support replies.")
- [Set Up Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&release=264.0.0&type=5 "Set up Marketing Performance Intelligence to unify marketing data and analytics with Data 360, Tableau Next, and the Marketing Semantic Data Model. Use embedded reports and comprehensive dashboards to analyze campaign and content performance, track marketing goals, understand customer journeys, and identify opportunities to improve ROI.")