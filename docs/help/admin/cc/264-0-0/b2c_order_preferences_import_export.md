---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40e0180bbf065ff815ff3d31eb0cb2df9d393fe0b049521167cd3fb76d5174a0
title: Order Preference Import and Export
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_order_preferences_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_order_preferences_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 738a9223d69df7804edab7547ce4261b15aefa62bb85e9dfa60cec06f5ec0e2d
description: Import and export some B2C Commerce order preferences.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Order Preference Import and Export

Import and export some B2C Commerce order preferences.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Import and export the following B2C Commerce site preferences:

- Order Export Settings
    - OrderEditExportDelay
    - OrderExportDelay
    - OrderExportFormat
- Order Storage Settings
    - OrderIPLoggingEnabled
- Order Data Settings
    - OrderLifetime — Order Retention
    - FailedOrderRetention
    - RetainNonExportedOrders
- Failed Orders Setting
    - FailNonPlacedOrdersAfter — Auto-Fail Orders
- Order Creation Settings
    - GenerateCustomerNumberEnabled — Generate Customer No. for Guest Orders
- Order Access Settings
    - StorefrontOrderAccess — Limit Storefront Order Access

#### See Also

- [Order Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_order_preferences.htm&release=264.0.0&type=5 "Select how Salesforce B2C Commerce processes orders.")
- [Site Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_site_import_export.htm&release=264.0.0&type=5 "The site.xsd schema file describes the structure of data that is exported from an instance to a zip file, or imported from a .zip file. The site.xsd file describes all site-related data and global, non-site-related data (that is, organization-level data, such as shipping methods).")