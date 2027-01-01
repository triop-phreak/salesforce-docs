---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2a3d76a9158e0a82b9b3d34f17abb2e0b22b83bbdc6fbe42b7074ad94305bd3
title: Configure and Use the Account Page for Service Representatives in Public Sector Solutions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_use_account_page_for_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_use_account_page_for_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43c9d7eba7009213a04e5d54d1774b1397c623fc612e9ee3b609bde2c72ad4e0
description: Efficiently resolve constituents' issues with an account Lightning record page that includes useful information and tools for caseworkers and service representatives.
products:
  - Public Sector
release: "264"
---
# Configure and Use the Account Page for Service Representatives in Public Sector Solutions

Efficiently resolve constituents' issues with an account Lightning record page that includes useful information and tools for caseworkers and service representatives.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57819e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57819e65 ">To set up the Account page for service representatives:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57819e65 ">Customize Application AND Public Sector Service Excellence</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57819e65 ">To edit the Account page for service representatives:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57819e65 ">Customize Application AND Public Sector Service Excellence AND Industry Service
              Excellence AND Interaction Summary</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57819e65 ">To use the Account page for service representatives:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57819e65 ">Public Sector Service Excellence AND Industry Service Excellence AND Interaction
              Summary</td>

          </tr>
        </tbody>
      </table>

- **[Learn About the Page](https://help.salesforce.com/s/articleView?id=ind.psc_configure_use_account_page_for_service.htm&release=264.0.0&type=5)**  
    Public Sector provides a Lightning record page that's designed to help caseworkers and others stay on top of relevant information and tasks so they can answer questions and resolve issues that constituents bring to their attention. The page, which is included in the Public Sector: License and Permit Management and Public Sector: Inspection Management apps, applies to both business and person accounts. It includes these components.
- **[Enable the Page](https://help.salesforce.com/s/articleView?id=ind.psc_configure_use_account_page_for_service.htm&release=264.0.0&type=5)**  
    Turn on the account Lightning record page that offers useful components for caseworkers and service representatives.
- **[Customize the Page](https://help.salesforce.com/s/articleView?id=ind.psc_configure_use_account_page_for_service.htm&release=264.0.0&type=5)**  
    Edit component properties and reposition, add, and remove components on the account Lightning record page for service representatives.

## Learn About the Page

Public Sector provides a Lightning record page that's designed to help caseworkers and others stay on top of relevant information and tasks so they can answer questions and resolve issues that constituents bring to their attention. The page, which is included in the Public Sector: License and Permit Management and Public Sector: Inspection Management apps, applies to both business and person accounts. It includes these components.

- The Account card shows the account name, address, and phone number. Person accounts also include age and email (1).
- The Timeline shows related events, including cases, care plans, goal assignments, benefit assignments, and interaction summaries. Select a date range for the items in the Timeline, filter events by type, and change the sort order. To view details, click any item (2).
- Use the Action Launcher to quickly start relevant service actions, such as logging a call, creating a case, or creating a task (3).
- The Alerts component shows a list of pending record alerts for the account, which you can dismiss or snooze (4).
- A tabbed Lightning web component shows complete account details, relevant related lists, and interaction summaries of meetings and conversations (5).

![A person account page that shows an Account card, Account Timeline, Action Launcher, Alerts, and Interaction Summary.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_account_service_page.png)

The page is all about taking action. Jot down notes from a call by creating an interaction summary. Create a care plan from the Timeline. Or open a case from the Action Launcher. Customize the properties of the components and which components show on the page to suit your agencies' needs.

## Enable the Page

Turn on the account Lightning record page that offers useful components for caseworkers and service representatives.

1. From Setup, in the Quick Find box, search for Public Sector and then select **Service Excellence Settings**.
2. To create and manage service features, click the toggle .
    
    Public Sector enables the account Lightning record page for service representatives and creates a Timeline for it. The page appears by default for all business account records. To show the page by default for person accounts, complete these additional steps.
3. From the App Launcher, find and select **Accounts**. Then, open any person account record.
4. Click ![The Setup icon, which is a gray gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/setup_icon.png) and select **Edit Page**.
5. In the properties panel, rename the page. For example, for Label, enter Account Record Page for Service.
6. Save the page and, when prompted, click **Activate**.
7. Click **Assign as Org Default** and then click **Close**.

The account Lightning record page for service representatives is now the default for both business and person accounts. Because it's the org default, the page shows for accounts for all Public Sector apps.

## Customize the Page

Edit component properties and reposition, add, and remove components on the account Lightning record page for service representatives.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_tip.png)

Tip To preserve the default account Lightning record page for service representatives in case you want to use it again, make your updates to a copy of it: From Setup, in Lightning App Builder, click **Clone** next to Account Record Page for Service. Then, click **Edit** and make your changes to the copy. When you're done, remember to assign your new version of the page as the org default.

1. On any account record page, click ![The Setup icon, which is a gray gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/setup_icon.png) and select **Edit Page**.
2. To change which events show in the Timeline, select it on the page canvas and then, in the properties panel, under Timeline Configuration, click Select. Drag items to add or remove them from the list.
    
    To customize the Timeline further, edit it in Setup. Deactivate the Timeline, make your changes, and reactivate it. For more information, see [Configure and Use Timeline in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_timelines.htm&release=264.0.0&type=5 "Give caseworkers and other users a chronological view of a constituent's interactions with your agencies. With a timeline, caseworkers can see all past interactions, cases, complaints, referrals, and care plans with a constituent. Visualize the information chronologically, and click any event to see more information and related details.").
3. To change the actions that appear in the Action Launcher, select it on the page canvas and then, in the properties panel, select a deployment.
4. To change the position of a component on the page, in the page canvas, drag it to a different location.
5. To remove a component, select it and then click ![Trash can icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/trash_can_icon.png).
6. To add a component, select it in the Components panel and drag it to the page canvas.
7. Save your changes.