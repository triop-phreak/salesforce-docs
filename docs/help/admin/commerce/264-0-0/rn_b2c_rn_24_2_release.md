---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14e79bc97822023fcf89c35d97ac391f833d5c03e49cbb842af967cfa1586149
title: 24.2 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_24_2_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_24_2_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0a90decc64e4068dfbfa6b1778acf84177a6389957b8f1cc9fd255699934698
description: The B2C Commerce 24.2 release occurs January 30 , 2023 through February 29, 2024.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 24.2 Release

The B2C Commerce 24.2 release occurs January 30 , 2023 through February 29, 2024.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Get a Higher Level of Time Stamp Accuracy with ProductInventoryRecord.AllocationResetDate](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_get_higher_level_of_time_stamp_accuracy_with_.htm&release=264.0.0&type=5)**  
    `ProductInventoryRecord.AllocationResetDate` now supports a higher level of accuracy in the database. The change is backward-compatible.
- **[Specify a Date Format for Locales](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_specify_date_format_for_locales.htm&release=264.0.0&type=5)**  
    You can now modify the date settings format in Business Manager so that the script API method `dw.util.Calendar.getFirstDayOfWeek()` returns the first day of the week in the date format used by your site locale. Previously, you couldn’t modify the date format to match the local or regional context.
- **[Replace eCDN Firewall Rules with new eCDN Custom Rules](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_replace_ecdn_firewall_rules.htm&release=264.0.0&type=5)**  
    Commerce Cloud B2C Commerce has migrated all existing firewall rules to a new custom rules CDN-API endpoint. All customers are directed to transition to using custom rules in place of firewall rules.
- **[Prepare for Third-Party Cookie Restrictions](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_prepare_for_third_party_cookie_restrictions.htm&release=264.0.0&type=5)**  
    To prepare for third-party cookie restrictions introduced by Google in 2024, Salesforce B2C Commerce is introducing a new feature toggle that enables partitioned cookies. The partitioned cookie toggle is available in Business Manager with the default value set to disabled.
- **[Update Social Selling Cartridges](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_update_social_selling_cartridges_24_2.htm&release=264.0.0&type=5)**  
    Extend your social selling business functionality with the following updates. The updates cover common updates across all channels as well as channel-specific functionality.
- **[Write Custom Script Code with SCAPI Custom APIs](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_write_custom_script_code_with_scapi_custom_apis.htm&release=264.0.0&type=5)**  
    SCAPI Custom APIs are now generally available. SCAPI Custom APIs provide a framework enabling developers to write custom script code and expose this functionality as a custom REST API under the SCAPI framework.