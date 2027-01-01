---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c89c334b4dc2d321f1584f5edc948adb9896eb1ff435859a167a0c9ab3c905bd
title: 23.1 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_23_1_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_23_1_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63b292df86beed65b88d115d15be3a32fa0d360e301d9cb69137c880d194453a
description: The B2C Commerce 23.1 release occurs Nov. 29, 2022 through Jan. 26, 2023.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 23.1 Release

The B2C Commerce 23.1 release occurs Nov. 29, 2022 through Jan. 26, 2023.

Stay current with all the important B2C Commerce product updates by reviewing the release notes!

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Data Retention Has New Limits](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_new_data_retention_standard.htm&release=264.0.0&type=5)**  
    To comply with Salesforce Commerce Cloud data management and regulation standards, B2C Commerce is implementing a strict 180 days data retention for code and data replications. Replications after 180 days aren’t visible in the Business Manager replications module.
- **[OCAPI 23.1 - Property Selector Key Error Identifier](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_ocapi_propety_selector_key.htm&release=264.0.0&type=5)**  
    Beginning with OCAPI Version 23.1 a `MalformedSelectorException` is thrown if the selector key is incorrect. Previously, the property selection didn't work when the "`select=` key was incorrectly defined. For example, `select%20=(price)`, resulted in the selector being skipped without any error message, and the normal response was returned.
- **[OCAPI 23.1 - Basket Flash Validation Update](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_ocapi_basket_flash_validation.htm&release=264.0.0&type=5)**  
    With the release of OCAPI 23.1, The property selection mechanism now works with all Shop API resources that return a basket or create an order. Previously, validation returned an error in most instances.
- **[OCAPI 23.1 - Use Selectors with Expressions](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_ocapi_property_selector.htm&release=264.0.0&type=5)**  
    Selectors with expressions now work correctly when objects contain a property with markup text. Previously, when an object contained a property with markup text, selectors with expressions didn't work correctly.
- **[Create Orders from Stored Information with Salesforce Payments](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_improved_subscription_support_with_salesforce_payments.htm&release=264.0.0&type=5)**  
    Each time an order is placed, you can reuse the payment details, payer’s stored payment credentials, or off-session tokens from a previous payment.
- **[Migrate Deprecated Custom Jobs to Step-Based Jobs](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_migrate_jobs_to_steps.htm&release=264.0.0&type=5)**  
    Use the new migration tool to convert your deprecated custom jobs to step-based jobs. Previously, migrating deprecated custom jobs required long development times. The migration tool is available on the Jobs Details page for jobs running on the deprecated framework.
- **[Use a Unified URL for Your On-Demand Sandboxes](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_new_ods_url.htm&release=264.0.0&type=5)**  
    You can now access your on-demand sandboxes with a unified cluster-agnostic host name, so you no longer have to remember the cluster that your sandbox belongs to. The hostname matches the pattern `<realm>-<instanceId>.dx.commercecloud.salesforce.com`, for example, `zzzz-001.dx.commercecloud.salesforce.com`. It also matches the domain name of the B2C centralized admin API server, `admin.dx.commercecloud.salesforce.com`.
- **[Configure a Max-Age for HSTS](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_new_option_to_configure_a_max_age_for_hsts.htm&release=264.0.0&type=5)**  
    Add additional security to your B2C Commerce instance with the max-age for HSTS setting. Setting a max-age determines how long the HSTS settings stay enabled.