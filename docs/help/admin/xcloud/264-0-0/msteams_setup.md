---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19e0358f2c8b72376cbcd086e81b259a110eaae1ec6c60fbe6c0db5943cc02ce
title: Set Up Salesforce for Microsoft Teams (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/msteams_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cda299da09e7b328e6d6eafa89227841ed9b2198232f8bc6003376f86f2b9813
description: A Salesforce admin and a Microsoft admin each complete part of the setup for Salesforce for Microsoft Teams. Then each of your users connects their Salesforce account in Teams.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Set Up Salesforce for Microsoft Teams (Beta)

A Salesforce admin and a Microsoft admin each complete part of the setup for Salesforce for Microsoft Teams. Then each of your users connects their Salesforce account in Teams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Sales Cloud, Tableau Next, or Coworker license</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-microsoft_teams-264-0-0-production-enus/9e2b772b-ab47-468b-9ef5-1362de9a0fb7/images/icon_note.png)

Note Salesforce for Microsoft Teams is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Before You Begin

Make sure that your org and your Microsoft tenant meet these requirements.

**Salesforce**

- Enterprise, Performance, Unlimited, or Developer Edition with a Sales Cloud, Tableau Next, or Coworker license.

**Microsoft**

- A Microsoft 365 plan that includes Teams.
- A Microsoft admin who manages apps in the Teams admin center.
- Your Microsoft tenant ID. See [How to find your tenant ID](https://learn.microsoft.com/en-us/entra/fundamentals/how-to-find-tenant) in the Microsoft Entra documentation.

**Availability**

Salesforce for Microsoft Teams is available in [all languages that Salesforce fully supports](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5&language=en_US).

Before you roll out Salesforce for Microsoft Teams to your users, review its limits and the features that work differently in Teams. See [Salesforce for Microsoft Teams Limits and Considerations (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_considerations.htm&release=264.0.0&type=5 "Before you roll out Salesforce for Microsoft Teams, review its limits and learn which features work differently in Teams. Some of this behavior can change during the beta.").

## Who Does What

To set up Salesforce for Microsoft Teams, a Salesforce admin and a Microsoft admin work together. Each end user then connects their individual Salesforce and Microsoft Teams accounts.

  
| Who | Does What | Topic |
| --- | --- | --- |
| Salesforce admin | Turns on Salesforce for Microsoft Teams in Salesforce Go, connects the Microsoft tenant, selects the agent, and gives users access. Optionally, sets up flows that send notifications. | [Configure Salesforce for Microsoft Teams in Salesforce Go (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup_salesforce.htm&release=264.0.0&type=5 "Turn on Salesforce for Microsoft Teams (Beta), connect your Microsoft tenant, and choose the Agentforce Employee agent that your users chat with in Teams. Then give your users access, and optionally set up flows that send notifications."); [Notify Your Users in Microsoft Teams with Flows (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup_notifications.htm&release=264.0.0&type=5 "Use a flow to send Salesforce notifications to your users' Microsoft Teams activity feeds. A notification shows a record card that users can update in Teams, or a button that opens a page in Salesforce.") |
| Microsoft admin | Installs the Salesforce app and makes the app available to users. Optionally, installs the Salesforce agent for use in Microsoft 365 Copilot. | [Install Salesforce for Microsoft Teams (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup_microsoft.htm&release=264.0.0&type=5 "Install the Salesforce app in Microsoft Teams and make it available to your users. Optionally, install the Salesforce agent so that your users can chat with it in Microsoft 365 Copilot.") |
| Each user | Opens the Salesforce app in Teams and connects their Salesforce account. | [Use Salesforce for Microsoft Teams (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_use.htm&release=264.0.0&type=5 "Chat with Agentforce, get Salesforce notifications, and work with your Salesforce data without leaving Microsoft Teams. Start by connecting your Salesforce account in the Salesforce app.") |

The Salesforce admin needs the Microsoft tenant ID, which the Microsoft admin can provide. After both admins finish, let your users know that they can connect.

## What Salesforce Go Sets Up for You

When you turn on Salesforce for Microsoft Teams, Salesforce Go adds trusted domains, turns on partitioned cookies (CHIPS), turns on Omni-Channel, and creates the Microsoft Teams App User permission set. When you connect your Microsoft tenant, Go also creates the Salesforce Microsoft Teams messaging channel, with a Routing Unavailable automated response, and an Auth Provider. The integration needs this Auth Provider to function, so don't edit or delete it. You can find it on the Auth Providers setup page.

1. **[Configure Salesforce for Microsoft Teams in Salesforce Go (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup_salesforce.htm&release=264.0.0&type=5)**  
    Turn on Salesforce for Microsoft Teams (Beta), connect your Microsoft tenant, and choose the Agentforce Employee agent that your users chat with in Teams. Then give your users access, and optionally set up flows that send notifications.
2. **[Install Salesforce for Microsoft Teams (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup_microsoft.htm&release=264.0.0&type=5)**  
    Install the Salesforce app in Microsoft Teams and make it available to your users. Optionally, install the Salesforce agent so that your users can chat with it in Microsoft 365 Copilot.
3. **[Notify Your Users in Microsoft Teams with Flows (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup_notifications.htm&release=264.0.0&type=5)**  
    Use a flow to send Salesforce notifications to your users' Microsoft Teams activity feeds. A notification shows a record card that users can update in Teams, or a button that opens a page in Salesforce.