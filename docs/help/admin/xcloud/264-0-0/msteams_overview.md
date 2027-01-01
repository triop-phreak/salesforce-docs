---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6021299003c33314eafdf14d2654566fc9dc0cfbe2d1031839db9bc33a63fa3
title: Salesforce for Microsoft Teams (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/msteams_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.msteams_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b244bc0249b73fda451ba7a02cb0b0e9f9c0dc6404744ed09bf8262f0851dca6
description: Get access to Agentforce and Salesforce data in Microsoft Teams. Users chat with their Agentforce Employee agent, act on Salesforce notifications, and edit records from list views without leaving the app where they already collaborate.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Salesforce for Microsoft Teams (Beta)

Get access to Agentforce and Salesforce data in Microsoft Teams. Users chat with their Agentforce Employee agent, act on Salesforce notifications, and edit records from list views without leaving the app where they already collaborate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Sales Cloud, Tableau Next, or Coworker license</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-microsoft_teams-264-0-0-production-enus/9e2b772b-ab47-468b-9ef5-1362de9a0fb7/images/icon_note.png)

Note Salesforce for Microsoft Teams is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Salesforce for Microsoft Teams brings Agentforce into the conversations where your teams already work. There's no need to switch to Salesforce to look up an account, check on a deal, or update a record. Ask the agent or open the data directly in Teams.

## What Your Users Can Do

- **Get answers and get work done with Agentforce.** Chat with your Agentforce Employee agent in a 1:1 chat, or @mention it in a channel or group chat. With the right Microsoft 365 Copilot licenses, users can also open the agent from the Agents list in Microsoft 365 Copilot. The agent finds records, summarizes data, and takes action in Salesforce.
- **Act on what matters right away.** Get Salesforce notifications in the Teams activity feed and the app's Notifications tab, and open or update the record from the notification.
- **Work with Salesforce lists in Teams.** Search and filter Salesforce list views in the Lists tab, and open and edit individual records right from the list view.
- **Share records with context.** Paste a Salesforce record link, and Teams shows a card with the record's key details.
- **Preview Tableau Next metrics, visualizations, and dashboards.** Paste a Tableau Next link in a chat or channel, and Teams shows a preview card. Open the card to see the full, interactive version with current data.

## Where It Works

Salesforce for Microsoft Teams works in Teams on desktop, web, and mobile. If your Microsoft admin also installs the Salesforce agent, your users can open it from the Agents list anywhere that they use Microsoft 365 Copilot.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-microsoft_teams-264-0-0-production-enus/9e2b772b-ab47-468b-9ef5-1362de9a0fb7/images/icon_note.png)

Note Salesforce for Microsoft Teams is different from Salesforce in Microsoft Copilot (Beta), part of the Salesforce for Microsoft Copilot partnership. In Salesforce for Microsoft Teams, your Agentforce Employee agent answers users. In Salesforce in Microsoft Copilot, Microsoft 365 Copilot answers by using Salesforce skills and data. See [About Salesforce for Microsoft Copilot](https://help.salesforce.com/s/articleView?id=platform.what_is_microsoft_copilot.htm&type=5&language=en_US).

## How It Works

Each user connects their own Salesforce account in Teams. Everything in the app works as that user and respects their Salesforce licenses, permissions, and sharing settings, so users see and change only the data that they already have access to.

- **Agentforce:** Users chat with their Agentforce Employee agent in the Salesforce app, in channels and group chats, and in Microsoft 365 Copilot. Agent responses are labeled as AI-generated.
- **Notifications:** Flows that use the Notify Through Microsoft Teams (Record) or Notify Through Microsoft Teams (Button) action send notifications to users in Teams. Notifications appear in the Teams activity feed and in the app's Notifications tab.
- **Lists:** In the Lists tab, users open the Salesforce list views that they have access to, and then search, filter, and edit records.
- **Link previews:** When users paste a Salesforce record link or a Tableau Next metric, visualization, or dashboard link in a chat or channel, Teams shows a preview card.

Users can reach the agent in three places.

  
| Where | How Users Reach the Agent | Who Sees the Replies |
| --- | --- | --- |
| Salesforce app in Teams | Open the app and chat 1:1. | Only the user. |
| Teams channels and group chats | @mention **Salesforce** in a message. | Only the user who mentioned the agent. Replies expire after 24 hours. |
| Microsoft 365 Copilot | Select **Salesforce** from the Agents list. | Only the user. |

## Get Started

A Salesforce admin turns on Salesforce for Microsoft Teams (Beta) in Salesforce Go and completes the configuration steps, including selecting the agent. A Microsoft admin installs the Salesforce app in Teams and makes it available to your users. Optionally, the Microsoft admin also installs the Salesforce agent so that users can chat with it in Microsoft 365 Copilot. Then each user connects their Salesforce account. See [Set Up Salesforce for Microsoft Teams (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup.htm&release=264.0.0&type=5 "A Salesforce admin and a Microsoft admin each complete part of the setup for Salesforce for Microsoft Teams. Then each of your users connects their Salesforce account in Teams.") and [Use Salesforce for Microsoft Teams (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_use.htm&release=264.0.0&type=5 "Chat with Agentforce, get Salesforce notifications, and work with your Salesforce data without leaving Microsoft Teams. Start by connecting your Salesforce account in the Salesforce app.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-microsoft_teams-264-0-0-production-enus/9e2b772b-ab47-468b-9ef5-1362de9a0fb7/images/icon_note.png)

Note Salesforce for Microsoft Teams is a different app from Integration with Microsoft Teams (Legacy). If you already installed the legacy app, you can keep using it, but it isn't getting new features and will be retired in a future release. For new setups, and to chat with Agentforce in Teams, use Salesforce for Microsoft Teams. See [Integration with Microsoft Teams (Legacy)](https://help.salesforce.com/s/articleView?id=sales.teams_int_parent.htm&type=5&language=en_US).

- **[Set Up Salesforce for Microsoft Teams (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup.htm&release=264.0.0&type=5)**  
    A Salesforce admin and a Microsoft admin each complete part of the setup for Salesforce for Microsoft Teams. Then each of your users connects their Salesforce account in Teams.
- **[Use Salesforce for Microsoft Teams (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_use.htm&release=264.0.0&type=5)**  
    Chat with Agentforce, get Salesforce notifications, and work with your Salesforce data without leaving Microsoft Teams. Start by connecting your Salesforce account in the Salesforce app.
- **[Salesforce for Microsoft Teams Limits and Considerations (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_considerations.htm&release=264.0.0&type=5)**  
    Before you roll out Salesforce for Microsoft Teams, review its limits and learn which features work differently in Teams. Some of this behavior can change during the beta.
- **[Move from the Pilot to Salesforce for Microsoft Teams (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_pilot_upgrade.htm&release=264.0.0&type=5)**  
    If your org used the Salesforce for Microsoft Teams pilot, update your setup to work with the beta app. You update the messaging channel and your flows, your Microsoft admin installs the new app, and your users connect again.