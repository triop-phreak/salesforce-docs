---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c8952cc04536e23aad7a1451b3cb9d6c52dd59a3193423921b13c10711d681e
title: Configure Deep Linking for the Salesforce Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sapp_url_schemes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sapp_url_schemes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48c89427af018cc44f3669854c68692bcb4799bb15c3b8693e3de81b43aaf5f8
description: Use supported URL schemes for the Salesforce mobile application for Android and iOS to launch Salesforce from a third-party or web application. You can customize a URL scheme to perform a specific action when Salesforce launches. For example, if a user receives an email about a feed post, you can create a link for the user to tap to view the post in the Salesforce Mobile app.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Configure Deep Linking for the Salesforce Mobile App

Use supported URL schemes for the Salesforce mobile application for Android and iOS to launch Salesforce from a third-party or web application. You can customize a URL scheme to perform a specific action when Salesforce launches. For example, if a user receives an email about a feed post, you can create a link for the user to tap to view the post in the Salesforce Mobile app.

Salesforce-supported URL schemes allow your users to launch the Salesforce Mobile app and perform one of several actions.

- View a specific record in Salesforce, such as a record page, object home page, or feed post.
- View and download files.
- Follow a user and navigate to the user profile page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)

Note For a better experience on iOS, we recommend using universal links instead of URL schemes. For more information, see [Open Links with One Tap](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_universal_links.htm&release=264.0.0&type=5 "When Salesforce mobile app users tap Lightning URL and Chatter notification links on their phones, they’re taken directly to the mobile app. Learn more about which URL types are supported.").

- **[Salesforce App URL Scheme Format](https://help.salesforce.com/s/articleView?id=xcloud.sapp_url_schemes_format.htm&release=264.0.0&type=5)**  
    You can use two different formats to make a request to a Salesforce URL scheme.
- **[Additional Query Parameters](https://help.salesforce.com/s/articleView?id=xcloud.sapp_url_schemes_query_additional.htm&release=264.0.0&type=5)**  
    Salesforce Mobile app URL schemes support additional, optional query parameters. These parameters let you create links for users who belong to multiple organizations or Experience Cloud sites such that they can be correctly redirected.