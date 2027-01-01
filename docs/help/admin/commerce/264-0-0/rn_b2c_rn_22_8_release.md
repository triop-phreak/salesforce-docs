---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd1a7280faad6462d32beb70f81cfab3cecbadf74eaf7282fb3c126991189c51
title: 22.8 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_22_8_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_22_8_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b3d81869a9c56cdffb7273bbbeac1b4ba75708e44c83554fdb0cd98b8290c86
description: The B2C Commerce 22.8 release occurs July 21, 2022 through August 23, 2022.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 22.8 Release

The B2C Commerce 22.8 release occurs July 21, 2022 through August 23, 2022.

Stay current with all the important B2C Commerce product updates by reviewing the release notes! For a closer look at the features and enhancements in this release, [download](https://org62.my.salesforce.com/sfc/p/#000000000062/a/3y0000011KxY/OBzb7U5kuoLBxQ5gW8UufNixR14XqzaqrqtJrateVPQ) a PDF of the Preview.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Holiday Preparation Database Optimization](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_holiday_prep_db_opt_release.htm&release=264.0.0&type=5)**  
    As part of the 2022 Holiday preparation, the 22.8 release includes some database optimizations. The optimizations have the potential to cause a one-time increase in migration time during the 22.8 Preview and GA deployments. Some instances see a slightly longer impact during the maintenance window as part of the release deployment.
- **[Get More Storefront Calls](https://help.salesforce.com/s/articleView?id=commerce.increase_send_quota_mc.htm&release=264.0.0&type=5)**  
    The `api.dw.net.HTTPClient.send` quota has doubled. You can now make up to 16 storefront calls. The warning threshold has also been increased from 5 to 10.
- **[Access the Change History for Campaigns, Promotions, and Coupons](https://help.salesforce.com/s/articleView?id=commerce.prd_change_history_mc.htm&release=264.0.0&type=5)**  
    You can now use the change history feature in Business Manager to identify which campaigns, promotions, and coupons have been created, edited, or deleted on a production instance.
- **[Distinguish Between OCAPI and SCAPI Requests](https://help.salesforce.com/s/articleView?id=commerce.scapi_hook_script_mc.htm&release=264.0.0&type=5)**  
    Use the new method added to the `dw.system.Request` object to identify the SCAPI context. You can now distinguish between OCAPI and SCAPI requests in extension points (hooks). Direct access to the `'_sfdc_mercury'` header has been deprecated.
- **[Use Customer Import and Export for Salesforce Payments](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_import_export_payment_reference_je.htm&release=264.0.0&type=5)**  
    The Customer object (customer.xsd) now supports import and export of site-specific data about payment customers. The customer data tells the system where to find the payment data. It doesn’t include actual customer payment data.
- **[Verify Host Name Ownership with a TXT Record](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_add_certificate_to_zone_je.htm&release=264.0.0&type=5)**  
    When you create a zone and after you upload a custom host name certificate, you’re now required to verify ownership using a TXT record. The verification record is displayed in Business Manager after uploading the certificate. You create a TXT record in your DNS portal.