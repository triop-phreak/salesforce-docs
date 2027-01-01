---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44d60f64e38c58c58cf910d030213737d408cd084dac1eb5cdb005c8f3222e7f
title: Set Privacy Preferences for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_setting_privacy_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_setting_privacy_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 991b3bf34224968e25471b8decff8e116fffc0a4bab80cebe11885521a85c2c4
description: When shoppers visit a Salesforce B2C Commerce storefront, connected systems can collect and process their behavior and personal data to enhance the shopper experience. However, some shoppers can decide that they don’t want the merchant to collect their personal information.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Privacy Preferences for B2C Commerce

When shoppers visit a Salesforce B2C Commerce storefront, connected systems can collect and process their behavior and personal data to enhance the shopper experience. However, some shoppers can decide that they don’t want the merchant to collect their personal information.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Attention For guidance on setting DNT for headless implementations, see [Manage Shopper Tracking Preferences](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-tracking-preferences.html).

In Business Manager, configure the default setting for your tracking-related privacy preferences. B2C Commerce uses the default value for each new session unless you explicitly change it for a shopper.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The default privacy setting is disabled, with a tracking preference value of false, which means B2C Commerce doesn’t collect data. However, for merchants (or sites) that existed before the 18.3 release, the tracking preference is enabled. If you use resources that require tracking, turn on this preference for backward compatibility.

B2C Commerce applies the default value, or the customer-specific value, to any of the storefront's tracking-related actions. For how this setting changes Reports & Dashboards data, see [Do-Not-Track Impact on Reports & Dashboards](https://help.salesforce.com/s/articleView?id=cc.b2c_reports_dashboards_tracking_preferences.htm&release=264.0.0&type=5 "When a shopper session doesn't allow tracking, Reports & Dashboards still records the visit and the order activity. Reports & Dashboards replaces shopper identifiers on that visit, so you can't tie the visit to a specific shopper.").

To override this preference for an individual shopper, see [Consent Management: Track Shopper Consent in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_consent_management.htm&release=264.0.0&type=5 "Honor and respect your customers’ wishes when they request only specific forms of contact from your company or opt-out of certain types of data-sharing. We provide details to help you determine the best way to comply with the data protection and privacy regulations that apply to your company.").

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Site Preferences** | **Privacy Settings**.
2. Select a value for **Tracking (Default for New Storefront Session)**.
    
    - Enabled—Tracking is on by default. Custom code can turn it off per session.
    - Disabled—Tracking is off by default. Custom code can turn it on per session.
3. Select a setting for **Clickstream Honors Session DNT**.
    
    A shopper's session holds a clickstream object that contains the shopper's last 50 top-level requests (for example, pipeline calls). SiteGenesis uses this feature to find the last products that the shopper visited and show a browsing history. A script API gets the clickstream entries from the current session.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note
    
    This setting relates only to the clickstream API `dw.web.Clickstream` and doesn't control any other B2C Commerce clickstream functionality.
    
    - Yes—Clickstream honors the storefront do-not-track (DNT) session status.
        
        If session DNT=true, no clickstream events are collected.
        
        If session DNT=false, clickstream events are collected.
    - No—Clickstream events are collected regardless of the session’s DNT status.
4. Click **Apply**.

#### See Also

- [Consent Management: Track Shopper Consent in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_consent_management.htm&release=264.0.0&type=5 "Honor and respect your customers’ wishes when they request only specific forms of contact from your company or opt-out of certain types of data-sharing. We provide details to help you determine the best way to comply with the data protection and privacy regulations that apply to your company.")
- [Do-Not-Track Impact on Reports & Dashboards](https://help.salesforce.com/s/articleView?id=cc.b2c_reports_dashboards_tracking_preferences.htm&release=264.0.0&type=5 "When a shopper session doesn't allow tracking, Reports & Dashboards still records the visit and the order activity. Reports & Dashboards replaces shopper identifiers on that visit, so you can't tie the visit to a specific shopper.")