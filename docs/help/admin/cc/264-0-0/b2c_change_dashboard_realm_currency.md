---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 358d4b699dfafcac52c3a863fadefffb1af7f8c96814eab8a80d285ea36e5ab7
title: Change the B2C Commerce Dashboard Realm Currency
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_change_dashboard_realm_currency.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_change_dashboard_realm_currency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c21d23834f1917b28cedea89075bfa8e64ee0b4f93dc45d4de1c96a672821406
description: With B2C Commerce Reports and Dashboards, you set the realm currency setting so that aggregated realm data for all your sites shows in the selected currency.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Change the B2C Commerce Dashboard Realm Currency

With B2C Commerce Reports and Dashboards, you set the realm currency setting so that aggregated realm data for all your sites shows in the selected currency.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note You have 60 days from your go live date to configure the settings. At the end of the 60-day period, the option to change currency setting is no longer available in your Reports & Dashboard instance.

Changing the currency setting affects only the aggregated view of your sites. Individual sites continue to use the site currency set for them.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant tools** | **Analytics** | **Reports & Dashboards**.
2. Click the **Settings** icon.
3. Click the **Manage Realm** Tab.
4. Click the **Default currency** dropdown and select your currency.
5. Click **Save**.
    
    The page shows that the currency change is pending. Pending currency changes require 24 hours to take effect.
6. After 24 hours, return to the Manage Realm page to confirm the new setting and verify that there are no pending changes.
    
    The currency setting is now in effect, and all aggregated realm data for all your sites uses the selected currency.