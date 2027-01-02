---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7195ae8e6510eee367466b27dcccedb80c5fc12c175df88ef831f670870fd541
title: Sharing Visualforce Pages Between Mobile and Desktop
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/dev-best-practices/vf-dev-best-practices-dual-use-pages.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-dual-use-pages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b306ebab6c4cfd710ba5314c4255ef765baa3a7bd2ec164a9ec9f86993fa7e1b
products:
  - Salesforce Platform
---

# Sharing Visualforce Pages Between Mobile and Desktop

Revise Visualforce pages that appear in both the Salesforce mobile app and in the full Salesforce site to support both environments. This includes Visualforce pages used as custom actions and Visualforce pages added to standard page layouts.

Visualforce pages that need to work in both environments include:

-   Pages used as custom actions. Custom actions appear in the action bar in the Salesforce mobile app, and in the publisher menu in the full Salesforce site.
-   Pages added to normal page layouts, when `Available for Lightning Experience, Experience Builder sites, and the mobile app` is enabled for the page.
-   Custom Visualforce buttons or links added to normal page layouts.
-   Standard button overrides with Visualforce pages for the New, Edit, View, Delete, and Clone actions. Overriding standard list and tab controls isn’t supported in the app. Button overrides won’t appear in the app unless `Available for Lightning Experience, Experience Builder sites, and the mobile app` is enabled for the page.

    **note:** Standard buttons that are overridden with a Visualforce page disappear from record detail pages and record lists in the app if `Available for Lightning Experience, Experience Builder sites, and the mobile app` isn’t selected for the Visualforce page that overrides the corresponding button.


**note:** Visualforce pages and custom iframes aren’t supported in Lightning Experience on iPad Safari.

