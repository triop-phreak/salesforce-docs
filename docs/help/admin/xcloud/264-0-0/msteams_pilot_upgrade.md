---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88e484f7a86e822e491862df1092fc05b3631199161f4c4c535ccf6dcd48fb87
title: Move from the Pilot to Salesforce for Microsoft Teams (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/msteams_pilot_upgrade.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.msteams_pilot_upgrade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d10bea0298c4f2c434e0f23e3c6bfae845424c039000d9bd863db85dfbd22bb
description: If your org used the Salesforce for Microsoft Teams pilot, update your setup to work with the beta app. You update the messaging channel and your flows, your Microsoft admin installs the new app, and your users connect again.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Move from the Pilot to Salesforce for Microsoft Teams (Beta)

If your org used the Salesforce for Microsoft Teams pilot, update your setup to work with the beta app. You update the messaging channel and your flows, your Microsoft admin installs the new app, and your users connect again.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Sales Cloud, Tableau Next, or Coworker license</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-microsoft_teams-264-0-0-production-enus/9e2b772b-ab47-468b-9ef5-1362de9a0fb7/images/icon_note.png)

Note Salesforce for Microsoft Teams is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

1. From Setup, open **Salesforce Go**, and then open **Salesforce for Microsoft Teams (Beta)**.
    
    If the feature shows as off, select **Turn on Salesforce for Microsoft Teams (Beta)**, and complete the setup steps again. See [Configure Salesforce for Microsoft Teams in Salesforce Go (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup_salesforce.htm&release=264.0.0&type=5 "Turn on Salesforce for Microsoft Teams (Beta), connect your Microsoft tenant, and choose the Agentforce Employee agent that your users chat with in Teams. Then give your users access, and optionally set up flows that send notifications.").
2. On the **Salesforce Microsoft Teams** messaging channel, set the routing type to Agentforce Employee Agent if you use an agent, or to None. Then delete the routing flow that you used to route conversations to the agent.
3. Remove the Salesforce Microsoft Teams Fallback Queue from the channel by deselecting **Enable Fallback Queue**, and then delete the queue.
4. Delete the End Session Einstein Bot.
    
    If your org didn't use Einstein Bots before the pilot, turn off Einstein Bots.
5. Add a **Routing Unavailable** automated response to the **Salesforce Microsoft Teams** channel.
    
    New setups get this response automatically, but pilot orgs don't. Automated responses appear in your org's default language in Teams. For details, see [Customize Auto-Responses](https://help.salesforce.com/s/articleView?id=service.messaging_customize_auto_response.htm&type=5&language=en_US).
    
    1. From Setup, in the **Quick Find** box, enter Messaging Components, and then select **Messaging Components**.
    2. Click **New Component**, and then click **Next**.
    3. Select **Auto-Response**, and then click **Next**.
    4. Select the **Text** format, enter the message text, a name, and an API name, and then click **Done**.
    5. From Setup, in the **Quick Find** box, enter Messaging Settings, and then select **Messaging Settings**.
    6. Next to **Salesforce Microsoft Teams**, click the dropdown arrow, and then select **Edit**.
    7. In the Automated Responses section, next to **Routing Unavailable**, select the component that you created, and then save your changes.
6. Review flows that use the pilot Notify Through Microsoft Teams action.
    
    When the beta rolls out to your org, the action upgrades automatically to Notify Through Microsoft Teams (Button), which has new input validation. For example, the button link must be a Salesforce URL. If an action fails validation, the flow fails, and so does the action that triggered it, such as a record save. We recommend that you remove the pilot action from your flows, and then add the beta action and test each flow.
7. If your org didn't use Messaging before the pilot, turn off Messaging in Messaging Settings.
8. Ask your Microsoft admin to install the new Salesforce app and remove the previously uploaded app.
    
    See [Install Salesforce for Microsoft Teams (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup_microsoft.htm&release=264.0.0&type=5 "Install the Salesforce app in Microsoft Teams and make it available to your users. Optionally, install the Salesforce agent so that your users can chat with it in Microsoft 365 Copilot.").
9. Ask your users to connect their Salesforce accounts in the new Salesforce app in Teams.
    
    Because it's a new app, users go through the connection flow again from the start. See [Use Salesforce for Microsoft Teams (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_use.htm&release=264.0.0&type=5 "Chat with Agentforce, get Salesforce notifications, and work with your Salesforce data without leaving Microsoft Teams. Start by connecting your Salesforce account in the Salesforce app.").