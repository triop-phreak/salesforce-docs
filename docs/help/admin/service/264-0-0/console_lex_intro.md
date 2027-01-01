---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d90eea7593dc0a66a2daa7cec743854c6fd7b99f1c672168717a2c32e0115043
title: Salesforce Console in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console_lex_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console_lex_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c559b16da48b7dcb36957d6c68546590a1a0e196602bd47738b8d3befbfb25a3
description: Get started with the Salesforce console in Lightning Experience.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Salesforce Console in Lightning Experience

Get started with the Salesforce console in Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions
            </p>
            <p style="margin-bottom:0;">Lightning console apps are available for an extra cost to users
              with Salesforce Platform user licenses for certain products. Some
              restrictions apply. For pricing details, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

Use Lightning console apps to view multiple records and their related records on the same screen. Quickly work through records from a list using split view. To open a Lightning console app, use the App Launcher.

**Lightning Console App User Interface**

![Screen shot of a custom Lightning console app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/console/images/console_lex.png)

- The App Launcher ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/console/images/apps_120.png) (1) lets you switch between apps. To switch to another console app or back to a standard app, use the App Launcher. The name of the app you’re currently in is displayed next to the App Launcher.
- The navigation menu (2) displays the navigation item you currently have selected. To open the navigation menu, click ![Chevron pointing down icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/console/images/chevrondown_120.png). From there, you can view or edit your navigation items. Selecting a navigation item opens the navigation item’s home page. Objects open in table view ![Table view icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/console/images/table_120.png). Opening a record changes the view to split view ![Split view icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/console/images/side_list_120.png). Once in split view, click the navigation item again to switch back to table view, or use the **Display as** dropdown.
- Records open in workspace tabs, and related records opened from inside a workspace tab open in subtabs (3). You can refresh, pin, customize, and close a tab using the tab menu ![Chevron pointing down icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/console/images/chevrondown_120.png). You can also open navigation items in a new workspace tab by using **Ctrl+click** or **Cmd+click**.
- The split view panel (4) can be hidden with ![Left arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/console/images/left_120.png). Records opened from the split view panel open in new workspace tabs.
- The utility bar (5) lets you access common processes and tools like History and Notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_note.png)

Note

Lightning console apps don’t yet have full parity with Salesforce Classic console apps. For example, some features in Salesforce Classic console apps, such as push notifications and custom keyboard shortcuts, aren’t available in Lightning console apps. [Learn more](https://help.salesforce.com/articleView?id=console_lex_feature_parity.htm&language=en_US).

You can’t upgrade Salesforce Classic console apps to Lightning Experience from Setup. To get started in Lightning Experience, customize these Salesforce-provided Lightning console apps: Service Console and Sales Console.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_tip.png)

Tip

Speed up your work flow! Download the [Lightning Extension](https://sfdc.co/bm47Lj) and turn on the Link Grabber feature. The Link Grabber makes all Lightning links open in a new workspace tab instead of a new browser tab.

- **[What Features Are Available in Lightning Console Apps?](https://help.salesforce.com/s/articleView?id=service.console_lex_feature_parity.htm&release=264.0.0&type=5)**  
    Lightning console apps don’t yet have full parity with Salesforce Classic console apps. Some features available in Salesforce Classic console apps aren’t available in Lightning console apps.
- **[Who Can Access Lightning Console Apps?](https://help.salesforce.com/s/articleView?id=service.console_lex_access.htm&release=264.0.0&type=5)**  
    To access and use a Lightning console app, users must have the Lightning Console User permission and their profile must be added to the Lightning console app.
- **[Create and Edit a Custom Lightning Console App](https://help.salesforce.com/s/articleView?id=service.console_lex_create_custom.htm&release=264.0.0&type=5)**  
    Create custom console apps in Lightning Experience the same way that you create other Lightning Apps. Use the App Manager in Setup to customize your app’s color and branding, add a utility bar and items, configure navigation rules, and assign the app to user profiles. You can always come back and edit your console app at any time.
- **[Create and Assign Lightning Console Permission Sets](https://help.salesforce.com/s/articleView?id=service.console_lex_assign_perm_set.htm&release=264.0.0&type=5)**  
    If your org has purchased Lightning Console permission set licenses, you can assign the licenses to users with Salesforce Platform licenses to add access to Lightning console apps.
- **[Customize Lightning Pages for Lightning Console Apps](https://help.salesforce.com/s/articleView?id=service.console_lex_custom_pages.htm&release=264.0.0&type=5)**  
    Use the Lightning App Builder to create custom Lightning pages to ensure that your console users always have the records they need in a layout that works best for them.
- **[Personalize the Navigation Menu for Lightning Console Apps](https://help.salesforce.com/s/articleView?id=service.console_lex_personalize_nav.htm&release=264.0.0&type=5)**  
    Customize a console app’s navigation menu so that the user interface suits the unique way you work. You can add and reorder items, and rename or remove items you’ve added.
- **[Defer Loading Inactive Lightning Console Workspace Pages](https://help.salesforce.com/s/articleView?id=service.console_lex_defer_loading_inactive_pages.htm&release=264.0.0&type=5)**  
    The “Defer loading inactive console workspace pages” setting improves performance by minimizing extra page loads. For example, if this setting is enabled and you use a navigation rule to open a workspace page, then the page doesn’t load until the user navigates to that page. This setting is enabled by default.
- **[Limit the Maximum Number of Loaded Lightning Console Tabs](https://help.salesforce.com/s/articleView?id=service.console_lex_loaded_tab_limit.htm&release=264.0.0&type=5)**  
    To set the maximum number of loaded console tabs in a session, enable the Loaded Console Tab Limit feature.
- **[Customize Your Lightning Console App with Utilities](https://help.salesforce.com/s/articleView?id=service.console_lex_custom_utilities.htm&release=264.0.0&type=5)**  
    The utility bar is a great way to give your console users quick access to productivity tools, like softphones and History. It appears as a fixed footer in your Lightning console app and opens utilities in docked panels. Some utilities support pop-out, which lets them open in a new browser window.
- **[Lightning Service Console](https://help.salesforce.com/s/articleView?id=service.console_lex_service_intro.htm&release=264.0.0&type=5)**  
    The Service Console is a standard Salesforce Lightning console app that meets all your service needs. You can customize this app to make it your own.
- **[Lightning Sales Console](https://help.salesforce.com/s/articleView?id=service.console_lex_sales_intro.htm&release=264.0.0&type=5)**  
    The Lightning Sales Console is a standard Salesforce Lightning app that gives you all your sales tools at your fingertips to prospect leads, close deals, and manage relationships.
- **[Keyboard Shortcuts for Lightning Console Apps](https://help.salesforce.com/s/articleView?id=service.console_lex_keyboard_shortcuts.htm&release=264.0.0&type=5)**  
    Use keyboard shortcuts to work efficiently in Lightning console apps. Shortcuts help you navigate and work with records faster and without using your mouse. You can use these shortcuts with your web browser shortcuts.

#### See Also

- [Lightning Experience Console Limitations](https://help.salesforce.com/s/articleView?id=service.console_lex_limitations.htm&release=264.0.0&type=5 "Learn about the limitations of the console in Lightning Experience, and which features don’t yet have parity with Salesforce Classic console apps.")
- [_Salesforce Console Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console.htm)
- [Salesforce Console in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.console2_classic_intro.htm&release=264.0.0&type=5 "Get started with the Salesforce console in Salesforce Classic.")
- [_External Link_: Download the Lightning Extension from the Chrome Web Store](https://sfdc.co/bm47Lj)