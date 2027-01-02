---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8027e811971224ff63ed24530c44b5f873e7f0c1cce60b9b98673a001389f8d0
title: Excluding Visualforce Pages from Mobile or Desktop
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/dev-best-practices/vf-dev-best-practices-exclusive-pages.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-exclusive-pages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9ccbfff6e5b85f28f04dbc6108f05a980599380b68a31bc6d0d4442d60ecca4
products:
  - Salesforce Platform
---

# Excluding Visualforce Pages from Mobile or Desktop

To add Visualforce pages to either the Salesforce mobile app or the full Salesforce site, use tab and navigation settings.

Visualforce pages that can be configured to be desktop-only or mobile-only include:

-   Pages added to normal page layouts, when `Available for Lightning Experience, Experience Builder sites, and the mobile app` is disabled for the page. These only appear in the full Salesforce site.
-   Pages used in Visualforce tabs. You add tabs to mobile navigation separately from adding them to the full Salesforce site navigation.

