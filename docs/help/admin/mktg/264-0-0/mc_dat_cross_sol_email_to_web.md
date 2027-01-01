---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3fdc950bf450b72138445e3f3382d8d41c7ab5f2d3c032d876b76f7a1a3af18
title: Email to Web Conversion GA4 App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_cross_sol_email_to_web.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_cross_sol_email_to_web.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ee71a6f03c952d8d25388daac226649a07b91bee95dec0808e0cfe6eb84688f
description: The Email to Web Conversion GA4 app combines your Marketing Cloud Engagement and Google Analytics data into one view so that you can easily see how well your email campaigns are performing.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Email to Web Conversion GA4 App

The Email to Web Conversion GA4 app combines your Marketing Cloud Engagement and Google Analytics data into one view so that you can easily see how well your email campaigns are performing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports Advanced</td></tr></tbody></table>

Installing the app involves these high-level steps:

- Connect Google Analytics data.
- Match campaign names.
- Classify Google Analytics campaign names.
- Classify email campaign names.

- **[Classify Campaign Names](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_cross_sol_email_classify.htm&release=264.0.0&type=5)**  
    To harmonize your data, the Email to Web Conversion GA4 app relies on matching your Google Analytics and Marketing Cloud Engagement campaign names. Therefore, if you use different naming conventions for Google Analytics and Salesforce, you must classify your campaign names so that the app can locate the data from each source.
- **[Install the Email to Web Conversion GA4 App](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_cross_sol_email_install.htm&release=264.0.0&type=5)**  
    Installing the Email to Web Conversion GA4 app requires a Google Analytics account for the web analytics data. You must have UTM campaigns defined for your emails.
- **[View Email Campaign Performance](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_cross_sol_email_view.htm&release=264.0.0&type=5)**  
    Use the Email Campaign Performance dashboard to monitor your campaigns. The dashboard that’s created with this app is read-only and can’t be modified.
- **[GA4 Fields Available in the Email to Web Conversion App](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_cross_sol_email_ga4.htm&release=264.0.0&type=5)**  
    The Email to Web Conversion GA4 app was rebuilt to work with GA4, and therefore some fields were changed accordingly. This list displays the old fields that were used in the previous version of the app (Email to Web Conversion Deprecated), and the new fields that the new app (Email to Web Conversion GA4) uses. These fields appear in the run mode of the app.