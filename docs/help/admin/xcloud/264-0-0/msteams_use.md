---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 921a182bc33c9d65e1fe0901028b998a42ece338053ad0eff4eabe23a9214be8
title: Use Salesforce for Microsoft Teams (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/msteams_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.msteams_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a883a193a906a172314a2bbe0e44eac772ce653e4b12bddfa541375f0af11a38
description: Chat with Agentforce, get Salesforce notifications, and work with your Salesforce data without leaving Microsoft Teams. Start by connecting your Salesforce account in the Salesforce app.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Use Salesforce for Microsoft Teams (Beta)

Chat with Agentforce, get Salesforce notifications, and work with your Salesforce data without leaving Microsoft Teams. Start by connecting your Salesforce account in the Salesforce app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Sales Cloud, Tableau Next, or Coworker license</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-microsoft_teams-264-0-0-production-enus/9e2b772b-ab47-468b-9ef5-1362de9a0fb7/images/icon_note.png)

Note Salesforce for Microsoft Teams is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

The Salesforce app in Teams has a chat with Agentforce, a Notifications tab, and a Lists tab. You see and change only the Salesforce data that you already have access to.

## Connect Your Salesforce Account

1. In Teams, open the **Salesforce** app. If you don't see it, ask your Microsoft admin, or see [Add an app to Microsoft Teams](https://support.microsoft.com/en-us/office/add-an-app-to-microsoft-teams).
2. On the welcome card, click **Get Started**, and log in to Salesforce.

If the welcome card expires or doesn't appear, send connect to get a new one. To connect a different Salesforce account, send disconnect, and then send connect again. To see the available commands, send help.

After 6 months, connect your account again.

## Chat with Agentforce

Chat with the agent in any of these places.

- **1:1 chat:** Open the Salesforce app, and send a message.
- **Channels and group chats:** @mention **Salesforce** in your message. The agent gets only the messages that mention it, and only you see its replies. These private replies expire after 24 hours.
- **Microsoft 365 Copilot:** If your Microsoft admin installed the Salesforce agent, select Salesforce from the Agents list in the left pane of Copilot. The agent is available anywhere that you use Microsoft 365 Copilot, including Teams, Outlook, Excel, Word, PowerPoint, the Copilot website, and the Copilot desktop and mobile apps.

To get started, try a conversation starter, such as "Summarize my open opportunities" or "What tasks do I have due this week?" Wait for the agent to reply before you send another message. If you send messages before the agent replies, the agent can get confused and respond in ways that you don't expect. The first response can take longer. Agent responses are labeled as AI-generated.

## Get Notifications

Salesforce notifications appear in your Teams activity feed and in the app's **Notifications** tab, which shows notifications from the past 30 days. Click a notification to open the record or take action. Some notifications show a record card, where you update the record's fields.

## Work with List Views

In the **Lists** tab, open any Salesforce list view that you have access to. Search and filter the list, open a record, create, update, and delete records, and copy a link to a record. Lists show up to 2,000 records. Reports, dashboards, and some objects aren't available in the Lists tab.

## Preview Salesforce Record Links

When you paste a Salesforce record link in a chat or channel, Teams shows a card with the record's key details, based on the compact layout that your Salesforce admin set up. Each person sees the card according to their own Salesforce access. To get the latest data, click **Refresh**.

## View Tableau Next Metrics, Visualizations, and Dashboards

When you paste a Tableau Next link in a chat or channel, Teams shows a card with a preview. Open the preview in Microsoft Teams to refresh data and interact with the chart. You don't need the Tableau Next tab to see previews. The tab is available only to users in the Tableau Next pilot for Insight Briefings. For more about Tableau Next in Teams, see [Tableau Next in Microsoft Teams](https://help.salesforce.com/s/articleView?id=analytics.tua_msteams_overview.htm&type=5&language=en_US).