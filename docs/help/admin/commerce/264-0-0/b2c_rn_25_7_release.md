---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a4ef34097a0681c4ca3b0f9c106e5ebd6901265275b1c78f45b3fad92084d68
title: 25.7 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_7_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_7_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6c62962a70fc20c313765464d9f66dd19ebdefd54373da766faf9ed6552129d
description: The B2C Commerce 25.7 release occurs June 24, 2025 through Jul 24, 2025.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 25.7 Release

The B2C Commerce 25.7 release occurs June 24, 2025 through Jul 24, 2025.

Stay current with all the important B2C Commerce product updates by reviewing the release notes

To review past release notes, check out the [B2C Commerce Release Notes Archive](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_release_notes_archive.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Disable the Deprecated Storefront Toolkit](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_7_disable_storefront_toolkit.htm&release=264.0.0&type=5)**  
    To enhance security and the user experience, we now disable the deprecated Storefront Toolkit by default for new sites and imported sites. For existing sites, the behavior remains unchanged, but we recommend transitioning to the new Storefront Toolkit for enhanced functionality and support.
- **[Manage WS-Security Keys and Certificates in Business Manager](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_7_manage_security_keys.htm&release=264.0.0&type=5)**  
    Now you can manage WS-Security keys and certificates directly in Business Manager, making it easier to maintain different keys across various environments. This update simplifies key management and enhances security.
- **[Test and Refine Store Inventory Searches in Business Manager](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_7_search_index_query_testing.htm&release=264.0.0&type=5)**  
    Pilot and beta users of Shop the Store can lookup store inventory information in the Search Index Query Testing (SIQT) tool. You can add up to 10 store inventory list IDs to the inventory field in the SIQT tool. The increased number of inventory list IDs returns more accurate and relevant search results.
- **[Configure Brotli Compression Speed in Business Manager](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_7_brotli_compression.htm&release=264.0.0&type=5)**  
    Business Manager now offers Brotli Compression speed settings, which simplifies managing and optimizing static web assets. This update ensures smaller payloads and faster delivery times, enhancing the overall user experience.
- **[Migrate V1 Zones to V2 Zone Configurations for Enhanced Security and Performance](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_7_migrate_v1zones_v2zones.htm&release=264.0.0&type=5)**  
    Salesforce B2C Commerce now supports migrating deprecated proxy V1 zones to current V2 zone configurations in Business Manager. This update provides better security and performance, especially for ghost routing and traffic splitting scenarios.
- **[Access Control Center Audit Events in Log Center](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_7_audit_logs_migration.htm&release=264.0.0&type=5)**  
    As of June 2025, you can view Control Center audit events in Log Center, which offers a centralized location for log management. Access to audit events directly from Control Center will be phased out, but for backward compatibility, it will remain available until February 2026. After this date, the Audit Logs button in the Control Center UI will be removed, and Log Center will be the sole location to access these events.
- **[Concurrent Facebook (Meta) Pixel Injection and Server-Side Activity Tracking](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_7_facebook_integrations.htm&release=264.0.0&type=5)**  
    Starting in release 25.7, you can now enable both Facebook pixel injection and server-side activity tracking simultaneously. Previously, you could only enable one of these features at a time.