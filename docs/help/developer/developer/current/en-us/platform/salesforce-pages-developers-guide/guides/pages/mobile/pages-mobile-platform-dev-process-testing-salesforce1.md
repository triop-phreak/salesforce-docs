---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75afe6f9bfcdff898d055adaaf55b2cd339910095fd83ea1fe4ac780cf51e564
title: Testing Visualforce Pages in the Salesforce Mobile App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/mobile/pages-mobile-platform-dev-process-testing-salesforce1.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-mobile-platform-dev-process-testing-salesforce1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 174c2024ad5694df6667def9dc0414b1b05b39d7246c5f368a243123eb1a4fb6
products:
  - Salesforce Platform
---

# Testing Visualforce Pages in the Salesforce Mobile App

If you’re creating pages that will be used in Lightning Experience, Salesforce Classic, and the Salesforce mobile app, review your pages in all environments while you’re working on them. To test thoroughly, use multiple browsers, or even multiple devices, to view your pages. You’ll want to have access to at least one additional test user as well.

Here’s an example of how you might set up your development environment.

## Main Development Environment

This environment is where you work in Setup to make changes to your organization, like adding custom objects and fields, and maybe where you write actual code, if you use the Developer Console. Review your page’s design and behavior in Salesforce Classic in this environment.

-   **Browser:** Chrome
-   **User:** Your developer user
-   **User interface setting:** Salesforce Classic

## Lightning Experience Review Environment

This environment is where you check your page’s design and behavior in Lightning Experience.

-   **Browser:** Safari or Firefox
-   **User:** Your test user
-   **User interface setting:** Lightning Experience

## Salesforce App Review Environment

This environment is for checking your page’s design and behavior in the Salesforce mobile app.

-   **Device:** iOS or Android phone or tablet
-   **Browser:** Salesforce app
-   **User:** Your test user
-   **User interface setting:** Lightning Experience or Salesforce Classic

