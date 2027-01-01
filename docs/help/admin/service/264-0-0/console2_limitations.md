---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30320e20b6aa865a2102aa2db5837e232e15457dce63a1366341d59ffc3a723c
title: Salesforce Classic Console Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console2_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console2_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5d1fc77c26f1f53a908dd17b826ebc6eb2a905174efc671d94d0889c33f6338
description: Learn about display, access, and customization limitations for a console.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Salesforce Classic Console Limitations

Learn about display, access, and customization limitations for a console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Display Limitations

- Salesforce Console in Salesforce Classic is available only in [supported browsers](https://help.salesforce.com/articleView?id=xcloud.getstart_browser_aloha.htm&type=5&language=en_US). If you use an unsupported browser, you get a degraded experience. For best performance, we recommend that console users adopt the Google Chrome™ browser and machines with 8 GB of RAM. Keep in mind that 32-bit systems are subject to memory limitations. To take full advantage of the added RAM, use 64-bit versions of both the operating system and the browser.
- When using Chat in the Salesforce Classic Console, we recommend using Internet Explorer 8, 9, or 10 or the latest stable version of Firefox or Google Chrome.
- A console offers limited support for right-to-left languages, such as Arabic or Hebrew. Since right-to-left languages aren’t fully supported, some features don’t appear as expected in a console, such as Case Feed, Chat, and Salesforce Knowledge.
- All Salesforce CRM Content items display as primary tabs in a console.
- When using Social Accounts, Contacts, and Leads, the Social Viewer window doesn’t align properly within a console.
- Record home pages, including their standard Tools sections, don’t display in a console.

## Behavior and Access Limitations

- Back buttons on browsers aren’t supported for a console and don’t work as expected.
- A Salesforce console doesn’t meet accessibility requirements.
- Visualforce pages don’t refresh when you click ![Save changes button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/console/images/console2_mutton.png) and select **Refresh all primary tabs** or **Refresh all subtabs**. In addition, if you override a detail page with a Visualforce page that uses related lists, any new records created using that related list aren't displayed until the page is reopened in a new tab.
- If you edit a page layout in the console, such as adding a primary tab component like an interaction log, the updated layout isn’t displayed until the page is closed and then reopened in a new primary tab.
- You can't directly edit the fields on the highlights panel; however, when you change those fields on a record, the highlights panel is automatically updated.
- Some objects haven’t been fully adapted to a console, such as reports, dashboards, and Chatter. These and other objects are marked with an asterisk (\*) in the console setup area and can cause unexpected behaviors. For example: (1) When viewing opportunity splits, clicking **Cancel** doesn’t close the subtab; instead, the page detail information is opened in a subtab; (2) opportunity line items and quote line items don’t automatically refresh when changed—you must refresh the page to see the latest changes.
- If you leave a console and return to it, any subtabs that were displayed don’t automatically reload. Also, if you leave a console by selecting an app from the Lightning Platform app menu, your browser's **Back** and **Forward** buttons don’t work as expected.
- If you save changes in a lookup component, and you have unsaved changes in another lookup component, the unsaved changes are lost without a warning message.
- If you click a custom link or a link in a text field, such as **https://salesforce.com/** in a case Description, the link appears in a window instead of a tab.
- If you refresh the Change Case Status page in a console, an Unable to Access Page error appears.
- If Chatter is disabled, you can’t use pinning in search results.
- If you log in to another Salesforce app while you’re logged in to a Salesforce Classic Console app, you can’t accept new chat requests.

## Customization Limitations

To edit a Salesforce Classic console app, you must be in Salesforce Classic. From Setup, enter Apps in the Quick Find box, then select **Apps** and click **Edit** next to your console app.

You can’t upgrade a Salesforce Classic console app to Lightning Experience. You can choose to display or hide the app in the Lightning Experience App Launcher, but you can’t edit the app from the App Manager page in Lightning Experience Setup. To get started in Lightning Experience, customize these Salesforce-provided Lightning console apps: Service Console and Sales Console. You can also recreate your Salesforce Classic console app in Lightning Experience.

- The console doesn’t support Chatter Messenger.
- Due to third-party cookie restrictions in modern web browsers, Visualforce pages can’t load in Salesforce Classic console apps when third-party cookies are disabled. See [Visualforce Limitations in Salesforce Classic When Third-Party Cookies are Blocked](https://help.salesforce.com/s/articleView?id=003786014&type=1&language=en_US).
- Some Visualforce pages don’t display correctly in a console unless they're updated to show in it.
- The console doesn’t support Visualforce pages that use the **Require CSRF protection on GET requests** preference. If you use Visualforce pages with CSRF protection, your agents can receive errors when trying to access the page.
- Call center users can only use a softphone in a Salesforce console if they're using a CTI adapter built with [Open CTI](https://help.salesforce.com/s/articleView?id=service.cloud_cti_api_overview.htm&type=5&language=en_US).
- The highlights panel for Chat Transcripts is editable, but you can’t turn it on for users.
- You can’t add a console to customer portals or partner portals.
- In Chatter Answers, administrators can’t customize the FAQ (Frequently Asked Questions) available to customers when they click **Need help?**.
- Joined reports aren't supported in console apps.

## External Object Limitations

- External objects are available in the Salesforce Console in Salesforce Classic only. Other consoles aren’t supported.
- External objects haven’t been fully adapted to a console and can cause unexpected behaviors. Other objects also haven’t been fully adapted to a console, but those objects are marked with an asterisk (\*) in the console setup area. External objects aren’t marked with asterisks.
- The external objects’ associated external data sources must have the **High Data Volume** option deselected. This requirement doesn’t apply to the cross-org adapter for Salesforce Connect.

#### See Also

- [Salesforce Console in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.console2_classic_intro.htm&release=264.0.0&type=5 "Get started with the Salesforce console in Salesforce Classic.")
- [Plan Your Salesforce Console Implementation](https://help.salesforce.com/s/articleView?id=service.console2_setting_up.htm&release=264.0.0&type=5 "Determine whether your console is for Service, Sales, or a unique business need. Think about your console users and what information they need most.")