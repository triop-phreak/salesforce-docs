---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61ce6ce583e2212cbf96bc0361dbdc5be8dddc84deca645b98ac49455e82ec00
title: Open Links with One Tap
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_universal_links.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_universal_links.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5146ea0689ae2af2c0ef5e53a4178b0421304def2bb7e93c0a7d5fd7596993a1
description: When Salesforce mobile app users tap Lightning URL and Chatter notification links on their phones, they’re taken directly to the mobile app. Learn more about which URL types are supported.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Open Links with One Tap

When Salesforce mobile app users tap Lightning URL and Chatter notification links on their phones, they’re taken directly to the mobile app. Learn more about which URL types are supported.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

Universal Links and Android App Links aren't supported on Mobile Publisher instances of the Salesforce mobile app. To link to specific pages on Mobile Publisher instances, see [Configure Deep Linking for the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.sapp_url_schemes.htm&release=264.0.0&type=5 "Use supported URL schemes for the Salesforce mobile application for Android and iOS to launch Salesforce from a third-party or web application. You can customize a URL scheme to perform a specific action when Salesforce launches. For example, if a user receives an email about a feed post, you can create a link for the user to tap to view the post in the Salesforce Mobile app.").

## iOS

When users on iOS 14 or later tap on these types of links on their phones, they’re taken to the correct page in the mobile app.

- All links from Chatter notification emails with `?fromEmail=1`
- Record links beginning with `/lightning/r/`
- Record links with a record relationship page specified, such as Chatter or Related Lists; `lightning/r/<recordType>/<recordId>/view?target=<tabname>`
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)
    
    Note Use the `?target=<tabname>` parameter only for navigating to relationship pages like Chatter or Related Lists. Do not use this parameter for regular record detail pages, as it may cause rendering issues.
- Object home and list links beginning with `/lightning/o/`
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)
    
    Note Links to the Recently Viewed list go to the object home page.
- Custom tab links beginning with `/lightning/n/`
- Chatter home links with `/lightning/page/chatter`
- Quick action links with `/lightning/action/quick`

For other links that were previously supported, users are taken to an "Open in Salesforce?" popup. iPhone users without the app installed are prompted to install it.

This feature also works on iPad for users who have the Salesforce mobile app installed on their device. iPad users without the app installed are taken to the page in Lightning Experience on their browsers.

## Android

When users tap on these types of links on their phones, they’re taken directly to the mobile app.

- Lightning links beginning with `/lightning/`, including record home, object home, listviews, and custom tabs
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)
    
    Note Links to related lists go to the record home page. Links to the Recently Viewed list go to the object home page.
- Record links with 15-digit IDs, including links from Chatter email notifications
- Record links with a record relationship page specified, such as Chatter or Related Lists; `lightning/r/<recordType>/<recordId>/view?target=<tabname>`
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)
    
    Note Use the `?target=<tabname>` parameter only for navigating to relationship pages like Chatter or Related Lists. Do not use this parameter for regular record detail pages, as it may cause rendering issues.