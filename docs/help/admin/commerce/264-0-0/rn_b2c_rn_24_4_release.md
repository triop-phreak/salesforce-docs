---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93febd2175f8e66bfeb32729d1ed70baeaf51f8ca0a831f6a965228b2c96e9fc
title: 24.4 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_24_4_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_24_4_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02555e6f7d50e7b98a9900515c8456301b5886b8ca6d4424cddcf47f77091012
description: The B2C Commerce 24.4 release occurs March 26 , 2024 through April 25, 2024.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 24.4 Release

The B2C Commerce 24.4 release occurs March 26 , 2024 through April 25, 2024.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Configure eCDN for Staging in Business Manager](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_configure_ecdn_for_staging_in_bm.htm&release=264.0.0&type=5)**  
    Starting with the 24.4 release, Business Manager will support configuring eCDN for staging environments. eCDN settings are specific to each instance (development, staging, and production), and you manage them individually. When you create a proxy zone in production, the zone doesn’t replicate a corresponding proxy zone in your development or staging instance. The new eCDN configuration feature simplifies onboarding new sites for staging instances, making it easier to mimic your production instance. Because the configuration uses the existing CDN-API, you can use either Business Manager or the API to manage your eCDN configurations.
- **[Auto-Correction is Disabled by Default](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_improve_search_with_auto_correction_setting.htm&release=264.0.0&type=5)**  
    The default setting for auto-correction for searchable attributes added after the B2C Commerce 24.4 release is now set to No. This change affects searchable attributes added through the Business Manager UI or via import. Existing configurations aren’t affected. Previously, when you added a searchable attribute, the default setting was Yes, which could cause issues in instances when search functions shouldn’t correct values, such as the product SKU, ID, or ISBN. Additionally, the auto-correction dictionary’s size can incrementally increase over time, leading to search noise.
- **[Manage More Images in Page Designer](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_manage_more_images_in_page_designer.htm&release=264.0.0&type=5)**  
    The Page Designer image and media picker now supports up to 1,000 images per folder. Previously, only 200 images within a folder were accessible in the image picker, even if more existed. The increased image limit improves the user experience for merchandisers and content creators and avoids workarounds, such as creating subfolders for extra images.
- **[OCAPI JWT Response to Updated Passwords Is Changed](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_ocapi_jwt_experience_for_updated_passwords.htm&release=264.0.0&type=5)**  
    To enhance security and align with the SLAS JWT session handling, we updated how the OCAPI JWT handles password changes. Now, if your customer changes their password, all previously issued active OCAPI JWTs are invalidated. The OCAPI client receives an HTTP 401 response, accompanied by a body message that indicates an invalid access token. Previously, the JWT remained valid until its normal timeout.
- **[Check for Customization with SCAPI](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_check_for_customization_with_scapi.htm&release=264.0.0&type=5)**  
    Two new SCAPI response headers are available to check for custom requests and resulting hook execution errors.
- **[Rogue Query Timeouts in B2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_rogue_query_timeouts.htm&release=264.0.0&type=5)**  
    To protect customer instances and associated services from outages, B2C Commerce restricts rogue queries that produce 200 thousand results or more. To better protect Salesforce B2C Commerce, Salesforce plans to limit the allowed offset value from 200 thousand to 10 thousand..
- **[Access On-Demand Sandbox Logs in Log Center](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_access_ods_logs_in_log_center.htm&release=264.0.0&type=5)**  
    Salesforce B2C Commerce On-Demand Sandbox (ODS) logs are now available in Log Center. This enhancement eliminates the need to use a separate URL to access ODS logs for the first-party instance of Log Center.
- **[Scheduled Backups Button Is Disabled](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_deprecated_backups_button.htm&release=264.0.0&type=5)**  
    The Scheduled Backups button is no longer available. Instead, use a custom job to schedule backups of your production and development environments.