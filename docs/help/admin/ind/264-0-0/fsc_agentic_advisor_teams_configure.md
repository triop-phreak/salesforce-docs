---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9b67dba5c0df82782f067db4b9870f1d865ee4183e9ae34a5a780df868c9c6e
title: Configure Agentic Advisor for the Microsoft Teams Surface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agentic_advisor_teams_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agentic_advisor_teams_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bf2b67f0961b0e8f0332c8f37fbf5bd6a0281ca320844d5fc2983ff600c5538
description: Choose what advisors see on the Home, Clients, and Meetings tabs in Microsoft Teams. Name the tabs, select a Run My Day definition, select Household Snapshot and Client Pulse configurations, and choose which components appear.
products:
  - Financial Services
release: "264"
---
# Configure Agentic Advisor for the Microsoft Teams Surface

Choose what advisors see on the Home, Clients, and Meetings tabs in Microsoft Teams. Name the tabs, select a Run My Day definition, select Household Snapshot and Client Pulse configurations, and choose which components appear.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d227323e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d227323e76 ">To use Financial Services:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d227323e76 ">
              <p>Financial Services Cloud Extension</p>
              <p>OR</p>
              <p>FSC Foundation</p>
              <p>OR</p>
              <p>FSC Sales</p>
              <p>OR</p>
              <p style="margin-bottom:0;">FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d227323e76 ">To configure the Microsoft Teams experience for Agentic Advisor:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d227323e76 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

You must connect your Microsoft tenant before you configure the surface.

1. To open the setup modal, go to the External Surfaces section of the Agentic Advisor setup page.
    1. From Setup, in the Quick Find box, enter Agentic Advisor, and then select **Agentic Advisor**.
    2. In the External Surfaces section, find Agentic Advisor for Microsoft Teams.
    3. Click **Configure Teams**.
        
        After you save your configuration for the first time, the button reads **Manage Teams**.
2. To name the tabs advisors see, define the tab labels.
    
    1. In Configure the Microsoft Teams Surface, on the Define step, enter a name for each tab in **Home tab name**, **Clients tab name**, and **Meetings tab name**.
    2. Review the Teams tab bar preview.
    3. Click **Next**.
    
    Home, Clients, and Meetings always appear in the Teams app, in this order. The name you give each tab is the label that advisors see. The capability behind each tab doesn't change.
3. To choose what advisors see on the Home tab, select a Run My Day definition.
    1. On the Configure step, select **Home**.
    2. Select the Run My Day definition to use. You can select only one definition.
4. To choose what advisors see for a client, select the components and configurations for the Clients tab.
    
    1. Select **Clients**.
    2. Turn on the components you want advisors to see: Household Snapshot, Client Pulse, Upcoming Meetings, Insights and Actions, Relationships, and Details.
    3. From the Household Snapshot configuration list, select the configuration to use.
    4. From the Client Pulse configuration list, select the configuration to use.
    5. Repeat steps b to d for person accounts.
    
    Insights and Actions needs the Run My Day definition from step 3. Settings apply automatically based on the type of account an advisor opens. Any configuration update applies automatically in Microsoft Teams.
5. To use your Meeting Concierge setup, review the Meetings tab.
    
    This tab needs no setup of its own, as the tab uses your existing Meeting Concierge configuration.
6. Save your configuration.

To make Agentic Advisor available in Microsoft Teams, install the Agentic Advisor app from [Microsoft Marketplace](https://marketplace.microsoft.com/en-us/). A Teams admin can install the app for your organization, and advisors can install the app themselves if your Teams policies allow it. For the steps, see [Manage your apps in the Microsoft Teams admin center](https://learn.microsoft.com/en-us/microsoftteams/manage-apps) and [Add an app to Microsoft Teams](https://support.microsoft.com/en-gb/teams/apps-service/add-an-app-to-microsoft-teams).

After the app is installed, advisors can open Agentic Advisor from Microsoft Teams.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Before you or any other user uninstalls Agentic Advisor from Microsoft Teams, click **Disconnect** in the upper-right corner of the Agentic Advisor app in Microsoft Teams. Disconnect ends the Salesforce session and clears locally stored data, so the uninstall is clean. Uninstalling the app without clicking Disconnect leaves the Salesforce session active.

#### See Also

- [Agentic Advisor for Wealth Management](https://help.salesforce.com/s/articleView?id=ind.fsc_agentic_advisor_wealth_mgmt.htm&release=264.0.0&type=5 "Agentic Advisor for Wealth Management is a connected suite of features in Salesforce Financial Services that gives wealth advisors a complete, AI-powered view of their clients and a connected way to manage every interaction. From a single, unified workspace, Agentic Advisor brings together Connector Library for data integration, a unified Client Details page, Run My Day for daily prioritization, Meeting Concierge for the full meeting lifecycle, Household Management, and Referral Management.")