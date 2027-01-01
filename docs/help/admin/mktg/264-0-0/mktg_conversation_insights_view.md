---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7876d29b2dd8e73049d6b0aa9af51b1f49618ba6707891fd68435d147a4e1eac
title: View Conversation Insights for a Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_conversation_insights_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_conversation_insights_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5746399e3a736e8491f6331968038cad5c60b6dcfb02aa7d447ee0b73d0c3dc
description: Open Conversation Insights from a campaign’s Performance tab. Filter by channel and date range.
products:
  - Marketing
release: "264"
---
# View Conversation Insights for a Campaign

Open Conversation Insights from a campaign’s Performance tab. Filter by channel and date range.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_important.png)

Important Agentforce Session Tracing can be turned on for only one business unit. Conversation Insights appears only in that business unit. The dashboard doesn’t appear in other business units even if reply rate and total conversation data exist there.

Before you start:

- Make sure Marketing Performance Intelligence is installed. Conversation Insights is available after you install it.
- To see escalated and deflected conversations, top topics, and top actions, make sure Agentforce Session Tracing is turned on.

A conversation is the back-and-forth that starts when someone replies to a campaign message, including messages handled by an Agentforce agent or a human representative.

For campaigns that aren’t two-way, the dashboard still appears, but reply and conversation metrics don’t show values.

1. From the Campaigns tab, open a campaign.
2. Select the **Performance** tab.
3. Select **Conversation Insights**.
4. Optionally, filter the dashboard by channel and date range.

What the metrics mean

 
| Metric | What it means |
| --- | --- |
| Total conversations | Unique conversations from the campaign, including agentic and non-agentic conversations. Includes conversations routed to an agent, an Omni-Channel flow, or an Omni-Channel queue. |
| Reply rate | The percentage of unique delivered messages that received at least one reply. Multiple replies to the same message count once. Unsubscribe requests and automatic replies aren’t included. |
| Total engaged users | Unique people who replied at least once. Opens and clicks don’t count. |
| Total users in campaign | Unique recipients across Email, SMS, RCS, WhatsApp, and Push. |
| Escalated conversations | Unique agentic conversations transferred to a human. Counted once the session ends or has been idle for 24 hours. Shown as a count and as a percentage of total conversations (escalated conversations / total conversations). Total conversations includes agentic and non-agentic conversations. |
| Deflected conversations | Unique conversations the agent resolved without a human handoff, based on Agentforce abandonment and deflection scores. If a conversation is escalated, it isn’t counted as deflected. |
| Other conversations | Unique conversations that aren’t escalated or deflected. Includes conversations with no Agentforce session. |
| Average replies in a conversation | Average number of customer replies in a conversation. |
| Top topics | Topics that appear most often in agentic user replies. Scroll to see more topics. |
| Top actions | Actions the agent ran most often in response to user replies. Scroll to see more actions. |

For an overview of Conversation Insights, see [Track Conversational Campaign Engagement with Conversation Insights](https://help.salesforce.com/s/articleView?id=mktg.mktg_conversation_insights.htm&release=264.0.0&type=5 "Conversation Insights shows how recipients reply to two-way campaign messages across Email, SMS, WhatsApp, and Rich Communication Services (RCS). Review the unique reply rate against deliveries and the number of conversations the campaign started.").