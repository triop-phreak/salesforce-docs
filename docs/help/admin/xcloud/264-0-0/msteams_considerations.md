---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ef2a1147b623c6b91f0d18ee3382f0a2c37f99efd173e07bc871afff62eb16f
title: Salesforce for Microsoft Teams Limits and Considerations (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/msteams_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.msteams_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 668bcd3a8e0b52495f2e8fb67d5e7744f1b06a0fcbfead6e423441f08c54fd96
description: Before you roll out Salesforce for Microsoft Teams, review its limits and learn which features work differently in Teams. Some of this behavior can change during the beta.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Salesforce for Microsoft Teams Limits and Considerations (Beta)

Before you roll out Salesforce for Microsoft Teams, review its limits and learn which features work differently in Teams. Some of this behavior can change during the beta.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Sales Cloud, Tableau Next, or Coworker license</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-microsoft_teams-264-0-0-production-enus/9e2b772b-ab47-468b-9ef5-1362de9a0fb7/images/icon_note.png)

Note Salesforce for Microsoft Teams is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Limits

  
| Limit | Value | Notes |
| --- | --- | --- |
| Message size | 100 KB | Applies to messages that the agent sends and receives. |
| Notifications per Microsoft tenant | 5 per second | Notifications that exceed the limit can be missing from the Teams activity feed, but they still appear in the app's Notifications tab. |
| Notifications across all Salesforce customers | 50 per second | All Salesforce customers share this limit. When demand is high, notifications can be missing from the Teams activity feed even if your org sends only a few. They still appear in the app's Notifications tab. |
| Notifications per user | 20 per minute | Notifications that exceed the limit can be missing from the Teams activity feed, but they still appear in the app's Notifications tab. |
| Agent response time in Microsoft 365 Copilot | 45 seconds | For requests that take longer, chat with the agent in a 1:1 chat in Teams. |
| Agent session length | 2 hours | You can't start a new session in a 1:1 chat. To start a new session sooner, @mention the agent in a channel or group chat, or open it in Microsoft 365 Copilot. |
| List views in the Lists tab | 2,000 records, 8 columns |   |

## Authentication

- **Users with OIDC SSO need an active session:** If your org uses OpenID Connect single sign-on, users must log in to Salesforce in their browser first, and then connect their account in Teams.
- **Connect one Microsoft user per Salesforce user:** If multiple Microsoft users connect to the same Salesforce user, only one of them receives each notification in the Teams activity feed, and which user receives it can vary.

## Agent Conversations

- **New agent versions apply after the session ends:** Users keep chatting with the previous version until their session ends, and they can't end a session early. To test the new version sooner, start a new chat with the agent.
- **The agent sees only @mentions in shared chats:** In channels and group chats, the agent gets only the messages that @mention it.
- **Some components appear differently:** Some agent components appear differently in Teams than they do in Lightning Experience, and some appear only as text. To build custom UI for Agentforce actions that can appear in Teams, see the [HXL developer guide](https://developer.salesforce.com/docs/platform/hxl/guide/get-started.html).
- **Private replies expire:** In channels and group chats, the agent's private replies expire after 24 hours. They may also disappear if you log out and log back in again.
- **Each conversation creates a record:** Conversations in Teams create Messaging Session records. See [Configure Salesforce for Microsoft Teams in Salesforce Go (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup_salesforce.htm&release=264.0.0&type=5 "Turn on Salesforce for Microsoft Teams (Beta), connect your Microsoft tenant, and choose the Agentforce Employee agent that your users chat with in Teams. Then give your users access, and optionally set up flows that send notifications.").
- **Stop doesn't cancel the response:** Clicking Stop hides the progress indicators, but the agent still sends its final response.
- **Coworker works differently in Teams:** Coworker replies appear as Markdown instead of the rich UI in Lightning Experience, and Coworker skills aren't supported. Chats with Coworker in Teams don't appear in the Coworker history in Salesforce.

## Notifications

- **Users must connect first:** Notifications sent before a user connects their Salesforce account aren't delivered.
- **Delivery timing can vary:** A notification can appear in the app's Notifications tab before it appears in the Teams activity feed.

## Link Previews

- **Not available in Copilot Chat:** Link previews don't appear in Microsoft 365 Copilot Chat.
- **Large chats show less detail:** In chats and channels with more than 60 people, record cards show only that a Salesforce record was shared. To see the record details, each person refreshes the card.
- **High-assurance sessions block previews:** Users whose profile requires a High Assurance session security level don't see link preview cards.

## Browsers and Cookies

- **First-party cookie setting can block tabs:** Turning on **Require first-party use of Salesforce cookies** in Session Settings can prevent Teams tabs from loading in some browsers. It can also prevent the live view of Tableau metrics and dashboards from loading.
- **Firefox needs cross-site cookies:** The app doesn't load when Enhanced Tracking Protection blocks all cross-site cookies.

## Tableau Next

- **Link previews are available to everyone:** All users in the beta can paste a Tableau Next metric, visualization, or dashboard link in a chat or channel to see a preview card.
- **The Tableau Next tab is limited to a pilot:** Only users in the Tableau Next pilot for Insight Briefings see the Tableau Next tab in the Salesforce app.

## Keep the Connection Working

- **One org per tenant:** You can connect one Salesforce org to one Microsoft tenant. To connect a single Microsoft Teams tenant to multiple Salesforce orgs, contact Salesforce Customer Support.
- **After a My Domain change:** Open the Salesforce Microsoft Teams messaging channel, and click **Refresh Connection**.
- **To turn off the feature:** In Salesforce Go, turn off **Turn on Salesforce for Microsoft Teams (Beta)**. The messaging channel is renamed Salesforce Microsoft Teams (Inactive). Flows and automations that use the Notify Through Microsoft Teams (Record) or Notify Through Microsoft Teams (Button) action keep running, but the notifications aren't sent.