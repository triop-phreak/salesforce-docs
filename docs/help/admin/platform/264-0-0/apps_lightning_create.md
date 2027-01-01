---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fd5f35823e9c9cd2e0c94457d1565a6ffda804a5872f1a9c645a030aaeee43b
title: Create Lightning Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/apps_lightning_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.apps_lightning_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92c2bbcc7894d29a7a2aa38fdbe0d0bf2a030f1b178a89a714d9271235382a14
description: As in Salesforce Classic, you can create apps in Lightning Experience, but with even more bells and whistles. You can brand and customize Lightning apps to help your users work more efficiently. For example, you can create a Lightning app for your finance department that includes all important items, including tabs, for users to complete common tasks. You can customize the navigation bar color, brand it with a logo, and make the app available in the App Launcher for the user profiles associated with the finance department.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create Lightning Apps

As in Salesforce Classic, you can create apps in Lightning Experience, but with even more bells and whistles. You can brand and customize Lightning apps to help your users work more efficiently. For example, you can create a Lightning app for your finance department that includes all important items, including tabs, for users to complete common tasks. You can customize the navigation bar color, brand it with a logo, and make the app available in the App Launcher for the user profiles associated with the finance department.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d197605e88">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197605e88 ">To view apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197605e88 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197605e88 ">To manage apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197605e88 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. From the Home tab in Setup, in the Quick Find box, enter App, and then select **App Manager**.
2. To use an existing custom app as the basis for a new custom app, find the source app in the list, select **Clone** from its action menu, and then go through the Lightning app creation wizard.
    
    This feature is only available for custom Lightning apps. It isn’t available for standard, connected, managed, community, or classic apps.
3. To create an app from scratch, click **New Lightning App**, and walk through the New Lightning App wizard.
    
    Here are some things you can do in the wizard.
    
    - Give your app a name, set its primary color, and give it a logo. The app description displays alongside the icon in the App Launcher. Make sure that the description is meaningful to your users.
    - Choose whether to override a custom theme’s brand image and navigation bar color with the brand image and color from the app.
    - Choose which type of navigation to use—standard or console.
    - Choose which form factors your app is available for.
    - Add a utility bar for common processes and tools, like Recent Items, Notes, Dialer, and Open CTI.
    - Customize which items appear in the app’s navigation bar.
    - Assign the app to user profiles.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note If you add more than 50 default navigation items to an app, your users can’t personalize the app’s navigation bar.
    
    When organizing the navigation bar, the item at the top of the list becomes your app’s landing page on desktop and mobile.
    
    The order of items in the navigation bar also determines the default objects shown in the Top Results page on the search results page. After the user interacts with the app for 15 days, Top Results reflects the user’s most frequently used objects. If the user doesn’t have access or permissions to the app, Top Results includes the Account, Contact, Opportunity, Case, Lead, People (User), and Group objects until the user’s most frequently used objects are determined.

#### See Also

- [Lightning Apps](https://help.salesforce.com/s/articleView?id=platform.apps_overview_lightning.htm&release=264.0.0&type=5 "With apps in Lightning Experience, members of your org can work more efficiently by easily switching between apps. Users can open apps you’ve created from the App Launcher. What’s most important to sales reps? Accounts, events, and organizations. How about sales managers? Reports and dashboards make the top of the list. Lightning apps take things to another level past Classic apps by letting you brand your apps with a custom color, logo, and utility bar.")
- [Create and Edit a Custom Lightning Console App](https://help.salesforce.com/s/articleView?id=service.console_lex_create_custom.htm&type=5&language=en_US)
- [Add a Utility Bar to Lightning Apps](https://help.salesforce.com/s/articleView?id=platform.apps_lightning_utilities.htm&release=264.0.0&type=5 "The utility bar is a specialized type of Lightning page that gives your users quick access to common productivity tools, like Notes and Recent Items. It appears as a fixed footer that users can access to open utilities in docked panels. Some utilities support pop-out, which lets them open in a new browser window.")
- [Salesforce App Considerations](https://help.salesforce.com/s/articleView?id=platform.apps_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with apps in either Lightning Experience or Salesforce Classic.")