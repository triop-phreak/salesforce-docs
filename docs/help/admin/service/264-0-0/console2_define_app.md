---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91e7f316d4e795bbce84bbc10447b68bf93b012144128537338012861126719c
title: Set Up a Salesforce Console App in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console2_define_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console2_define_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23142c5bebad9ab0aa929fb3b499f2de6bc90a901b14365a351f5cf93d241472
description: To create a console, administrators must create a console app.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Set Up a Salesforce Console App in Salesforce Classic

To create a console, administrators must create a console app.

Each console is a custom app that users select from the Lightning Platform app menu. The number of console apps you can create is based on your Salesforce org’s custom app limits.

1. From Setup, enter Apps in the Quick Find box, then select **Apps**, then click **Next**.
2. Click **New**, select Console, and click **Next**. Optionally, to copy an existing console, click **Clone** on the console’s detail page. Save a console that you’ve copied before you can update its cloned push notifications or keyboard shortcuts.
3. Type a label for the app, then click **Next**. The label can have a maximum of 40 characters, including spaces. This label is the app’s name in the Lightning Platform app menu.
4. Optionally, add a custom logo. Click **Insert an image**, choose a file image from the document library, then click **Next**.
5. Select the items to include in the navigation tab, then click **Next**. You can't add the following to the navigation tab: forecasts, ideas, answers, connections, portals, console, activities (tasks and events), the App Launcher, or buttons for customizing your org. Tab visibility settings, and the Overwrite users' personal tab customizations setting, don't apply to the navigation tab. For example, you can access Accounts from the navigation tab even if Accounts are Tab Hidden on user profiles.
6. Choose how items that aren’t selected from a primary tab or subtab display, then click **Next**. For example, choose whether cases display as primary tabs or as subtabs on parent records when selected from list views, search results, or screen pops. Click:
    
    - As a primary tab to display the object's records as primary tabs.
    - As a subtab of to display the object's records as subtabs. From the drop-down list, choose the parent record where the subtabs appear. For example, if you want cases to appear as subtabs on contacts, select Contact Name (Contact) in the Cases row. If parent records don't apply, subtabs appear as primary tabs. For example, if you make campaigns a subtab of leads but a lead doesn't belong to a campaign, that campaign appears as a primary tab.
7. Optionally, if your org has Service Cloud and Chat, select Include Chat in this App, and click **Next**. If you choose to include a chat workspace for Chat in your console, you can:
    
    - Choose records or pages to open as subtabs of chat sessions.
    - Select Include Suggested Articles from Salesforce Knowledge in Chat to display the articles tool in the chat workspace.
8. Assign the Salesforce console to user profiles:
    1. Check the Visible box to choose the user profiles for which the app is available.
    2. Check the Default box to set the app as that profile’s default app, meaning that new users with the profile see this app the first time they log in. Profiles with limits are excluded from this list.
9. Click **Save**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_tip.png)

Tip To see any setup changes to a console, refresh your browser.

#### See Also

- [Set Up a Service Console in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.console2_setting_up_serviceconsole.htm&release=264.0.0&type=5 "Create and customize a console app, then assign the Service Cloud User feature license to users.")
- [Set Up Sales Console in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.console2_setting_up_salesconsole.htm&release=264.0.0&type=5 "To enable a console for the first time, contact Salesforce then assign users the correct permission set license and user permissions.")
- [Brand a Salesforce Console in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.console2_components_color.htm&release=264.0.0&type=5 "You can brand a console by adding a custom logo to its header and specifying colors for its header, footer, and primary tabs.")