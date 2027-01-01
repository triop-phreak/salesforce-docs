---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 430278f56c8699d3fa3f6b4d35cdef18b1a2175c852303240cad57738a223087
title: Set Feature Switches in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_feature_switches.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_feature_switches.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 507e7e143baf2f6378b9950737b5eca94a48b1803fbacebaa2cfea7ed9ed0a7d
description: Salesforce B2C Commerce keeps certain new features turned off by default, to prevent disruption to your existing sites. Use feature switches, sometimes called feature toggles, to turn on new features only when your site is ready.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Feature Switches in B2C Commerce

Salesforce B2C Commerce keeps certain new features turned off by default, to prevent disruption to your existing sites. Use feature switches, sometimes called feature toggles, to turn on new features only when your site is ready.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

We recommend that you turn on a feature on one or more of your Secondary Instance Group (SIG) instances (sandboxes) and test your site modifications. Turn on the feature on your Primary Instance Group (PIG) instances only when you're confident that your changes work as expected.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Global Preferences** | **Feature Switches**.
    
    If the page contains no feature switches, it shows _There are currently no visible feature switches_.
3. Select the features that you want to turn on.
    
    For any feature switch that is visible on this page, a Salesforce admin can have either read-only or read-write permissions.
4. Click **Apply**.

#### See Also

- [Global Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_global_preferences.htm&release=264.0.0&type=5 "Configure global preferences for the entire organization, and sometimes, override those preferences at the site level. Global preferences include setting the time zone, locale, and sequence numbers for a site.")