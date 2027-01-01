---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d70f71d0551005667278a647cd19f26517f9fbb11e859fdff1251a1b1f40877
title: Import Google Leads into Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ads_import_new_leads_google.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ads_import_new_leads_google.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0319b8dc2264d8ed414fcf8d573fe12c5ba6f1a350ffb76fc25c244ba5f8c2b
description: Learn how to import leads from Google to Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Advertising
release: "264"
---
# Import Google Leads into Marketing Cloud Engagement

Learn how to import leads from Google to Marketing Cloud Engagement.

Install [Lead Capture for Marketing Cloud Engagement](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3u00000PsCCSEA3) from AppExchange.

1. Navigate to Lead Capture under the AppExchange tab.
2. Click **New Task**.
3. Click the **Google** icon.
4. Enter your Google login credentials.
5. Click **Next**.
6. Select a Google ad account.
    
    You can only select accounts you have access to in the dropdown.
7. Click **Next**.
8. Select one or more Lead Generation Forms.
9. Click **Next**.
10. Configure the Google lead form fields to map to corresponding data extension fields.
11. Click **Next**.
12. Review all accounts, forms, and sendable fields.
13. Click **Submit Lead Capture Task(s)**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_advertising_studio-264-0-0-production-enus/5a6dae7e-3675-4351-b8d1-a0fc296db685/images/icon_note.png)

Note Only ad accounts for which you have standard or admin user level permissions are available to you. Learn about [Google Ad Account access levels](https://support.google.com/google-ads/answer/9978556).

When the Lead Capture task is created, a data extension is also created automatically in your data extension folder.