---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1a8e3c155dd62466857c6dd4bd3eced5d608b96e405c97421add51055d4a938
title: Customize Lightning Apps with the Lightning App Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/apps_lightning_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.apps_lightning_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 194026bf9ee4c152c929cee05b2264de70c706d246fb7ec11584442457487f96
description: When you edit a Lightning app from the App Manager in Setup, you’re brought into the Lightning App Builder to manage the app’s settings. Update app branding, navigation, and other options, and manage the Lightning pages assigned to that app all in one place.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Customize Lightning Apps with the Lightning App Builder

When you edit a Lightning app from the App Manager in Setup, you’re brought into the Lightning App Builder to manage the app’s settings. Update app branding, navigation, and other options, and manage the Lightning pages assigned to that app all in one place.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Lightning App Builder is available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Lightning apps are available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167019e85">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167019e85 ">To manage apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167019e85 ">Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167019e85 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167019e85 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167019e85 ">To view apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167019e85 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From the Home tab in Setup, enter App in the Quick Find box, then select **App Manager**
2. Click ![Action dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_icon_action_list_item_dropdown.png) on a Lightning app’s row, and select **Edit**.
    
    Here are some things you can do from the App Settings tab.
    
    - Change your app’s name, primary color, and logo.
    - Override the org theme with your app’s brand image and nav bar color.
    - Add a utility bar for common processes and tools, like Recent Items and Notes.
    - Manage which default items appear in the app’s navigation bar.
    - Manage user profile assignments.
    
    On the Navigation Items tab, you can control which objects and other items—like Visualforce pages or Lightning components—are included in your app. To create a custom object by importing data from a spreadsheet, click **Create** at the top of the Available Items section.
3. Click the **Pages** tab in the Lightning App Builder header to see all the active Lightning pages assigned to the app, create pages, and open existing pages, even ones not associated with the app.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)
    
    Tip If you create pages for your app, when finished, don’t forget to click **Activation** to make them active for your users and assign them to the app.

#### See Also

- [Lightning Apps](https://help.salesforce.com/s/articleView?id=platform.apps_overview_lightning.htm&release=264.0.0&type=5 "With apps in Lightning Experience, members of your org can work more efficiently by easily switching between apps. Users can open apps you’ve created from the App Launcher. What’s most important to sales reps? Accounts, events, and organizations. How about sales managers? Reports and dashboards make the top of the list. Lightning apps take things to another level past Classic apps by letting you brand your apps with a custom color, logo, and utility bar.")
- [Create Lightning Apps](https://help.salesforce.com/s/articleView?id=platform.apps_lightning_create.htm&release=264.0.0&type=5 "As in Salesforce Classic, you can create apps in Lightning Experience, but with even more bells and whistles. You can brand and customize Lightning apps to help your users work more efficiently. For example, you can create a Lightning app for your finance department that includes all important items, including tabs, for users to complete common tasks. You can customize the navigation bar color, brand it with a logo, and make the app available in the App Launcher for the user profiles associated with the finance department.")
- [Get Help for Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&release=264.0.0&type=5 "The Lightning App Builder is a point-and-click tool that makes it easy to create custom pages for the Salesforce mobile app and Lightning Experience, giving your users what they need all in one place. The Lightning App Builder is also a one-stop shop for configuring Lightning apps.")