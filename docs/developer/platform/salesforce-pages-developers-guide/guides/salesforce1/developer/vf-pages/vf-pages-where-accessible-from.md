---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbef9d76ebd80ac7ebf875877cc08134cf5b426f4c3cb78e54e3b4377f2580a8
title: "Tell Me More: Where Visualforce Pages Can Appear in the Salesforce Mobile App"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/vf-pages/vf-pages-where-accessible-from.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-pages-where-accessible-from.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5122fcdbd194b5f99fc7f9e80469c19c5a025b97d5aec45162f7a03001c0e6c
products:
  - Salesforce Platform
---

# Tell Me More: Where Visualforce Pages Can Appear in the Salesforce Mobile App

When you create a Visualforce page, you can make it available from a number of places in the user interface.

- The default navigation menu, called Mobile Only—available when you tap ![Salesforce mobile app navigation menu icon](https://developer.salesforce.com/media/salesforce-pages-developers-guide/mobile_navigation_menu_icon.png) in the navigation bar at the bottom of the screen

  ![Salesforce mobile app default navigation menu](https://developer.salesforce.com/media/salesforce-pages-developers-guide/mobile_navigation_menu.png)

- Action bar and action menu—available from the top of any page that supports actions

  ![Create Quick Order action in the action menu](https://developer.salesforce.com/media/salesforce-pages-developers-guide/mobile_actions_menu.png)

You can also reference, and link to, another Visualforce page in your Visualforce markup using the supported navigation calls listed at [Navigation with the `sforce.one` Object](https://developer.salesforce.com/docs/atlas.en-us.salesforce1.meta/salesforce1/salesforce1_dev_jsapi_sforce_one.htm). Be sure to select `Available for Lightning Experience, Experience Builder sites, and the mobile app` for all pages in a multi-page process.

If a referenced page doesn’t have `Available for Lightning Experience, Experience Builder sites, and the mobile app` selected, it doesn’t prevent the referencing, or parent, page from appearing. However, when a user tries to access the non-mobile enabled page, they receive an “Unsupported Page” error message.
