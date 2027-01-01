---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0ab0df5b86cc5e9cff33082caa2616a7fecd846169457428c4dcbcfb4fac708
title: Install Salesforce for Microsoft Teams (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/msteams_setup_microsoft.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup_microsoft.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fc386afe8213df9e9e7e2abd42b40bddd7c50dd5ad8fd0ddf7d9a1ed75ef5e2
description: Install the Salesforce app in Microsoft Teams and make it available to your users. Optionally, install the Salesforce agent so that your users can chat with it in Microsoft 365 Copilot.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Install Salesforce for Microsoft Teams (Beta)

Install the Salesforce app in Microsoft Teams and make it available to your users. Optionally, install the Salesforce agent so that your users can chat with it in Microsoft 365 Copilot.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Sales Cloud, Tableau Next, or Coworker license</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-microsoft_teams-264-0-0-production-enus/9e2b772b-ab47-468b-9ef5-1362de9a0fb7/images/icon_note.png)

Note Salesforce for Microsoft Teams is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Complete these steps in the Microsoft Teams admin center and the Microsoft 365 admin center. If you're the Salesforce admin, share this topic with your Microsoft admin.

1. Find the Salesforce app.
    
    In Microsoft Marketplace, or in the Teams admin center under **Teams apps** | **Manage apps**, search for Salesforce, and select the app from salesforce.com. Two Salesforce apps are listed, so install the one that isn't marked (Legacy). You can also click **Install** in Salesforce Go to open Microsoft Marketplace.
2. Review the required permission on the **Permissions** tab.
    
    The only permission is `TeamsActivity.Send.User`. It's granted when the app is installed, so neither you nor your users need to consent to it.
3. Make the app available.
    
    On the app's **Users and groups** tab, make the app available to everyone, or to specific users or groups. For details, see [App centric management to manage user access to Teams apps](https://learn.microsoft.com/en-us/microsoftteams/app-centric-management) and [Manage your apps in the Microsoft Teams admin center](https://learn.microsoft.com/en-us/microsoftteams/manage-apps).
4. **Optional:** Preinstall or pin the app for your users.
    
    See [Preinstall Teams apps for your org users](https://learn.microsoft.com/en-us/microsoftteams/install-teams-apps) and [Manage agents and app setup policies in Microsoft Teams](https://learn.microsoft.com/en-us/microsoftteams/teams-app-setup-policies).
5. **Optional:** Install the Salesforce agent for Microsoft 365 Copilot.
    
    In the Microsoft 365 admin center, go to **Agents** | **All agents**, find the Salesforce agent, and deploy it to your users. Don't confuse it with the Salesforce plugin under **Agents** | **Tools**, which is for Salesforce in Microsoft Copilot (Beta), a separate feature. To make the agent easier to find, you can pin it for your users. Pinned agents appear in the Agents list in Copilot. For details, see [Manage agents in the Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/manage-copilot-agents-integrated-apps).

After the app is available, your users open Salesforce in Teams and connect their Salesforce accounts. See [Use Salesforce for Microsoft Teams (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_use.htm&release=264.0.0&type=5 "Chat with Agentforce, get Salesforce notifications, and work with your Salesforce data without leaving Microsoft Teams. Start by connecting your Salesforce account in the Salesforce app.").