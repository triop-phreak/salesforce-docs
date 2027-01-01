---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcb629b46bf5d7533c9c7f793058506f53508683c59a4a7b6ef63f1fd80ca1b1
title: 21.8 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_21_8_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_21_8_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 065891efd7cf8322527e31fe59e2870fa443760127b33cb1d3b5b276b8a55147
description: The B2C Commerce 21.8 release occurs July 22 through August 24, 2021.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 21.8 Release

The B2C Commerce 21.8 release occurs July 22 through August 24, 2021.

Stay current with all the important B2C Commerce product updates by reviewing the release notes! For a closer look at the features and enhancements in this release, watch the [21.8 Product Release Preview](https://salesforce.vidyard.com/watch/fyFcaDsZuqSZpo6smAyrQK?) video or [download](https://org62.my.salesforce.com/sfc/p/#000000000062/a/3y000000cY0p/hTdC2pAIjWEnKsVs1bbD1N0zWW8Jar2s_yJHnaHcjZs) a PDF of the Preview.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Manage High Scale Price Books Better with Delete-All Mode](https://help.salesforce.com/s/articleView?id=commerce.rn_hspd_delete_all_mode_w9332185_lb.htm&release=264.0.0&type=5)**  
    To quickly clean up old prices in your system, you can now use delete-all mode when importing read-only price books.
- **[Get Runtime Insights for OCAPI 21.8 Requests](https://help.salesforce.com/s/articleView?id=commerce.rn_metrics_data_api_resource_w9496096_mc.htm&release=264.0.0&type=5)**  
    The new OCAPI Data API `/metrics/{apitype}?offset={Integer}&limit={Integer}` provides insight into runtimes of individual OCAPI requests against the Shop or the Data API. The metrics resource responses are JSON-wrapped metrics in Prometheus Exposition format.
- **[Unified Authentication is Mandatory for Business Manager](https://help.salesforce.com/s/articleView?id=commerce.rn_mandatory_unified_authentication_w9608013_je.htm&release=264.0.0&type=5)**  
    With the 21.8 Release, all Business Manager instances migrate to the Unified Authentication Mandatory security stage.
- **[Selective Origin Shielding](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_selective_origin_shielding_w9698195_21_8_je.htm&release=264.0.0&type=5)**  
    To restrict access to PODs not originating from the Commerce Cloud content delivery network (eCDN) and increase site security and availability, we’re implementing selective origin shielding (SOS). SOS prevents bots from accessing the origin outside the eCDN.
- **[Expiring API Access Token Notification](https://help.salesforce.com/s/articleView?id=commerce.rn_api_token_notification_w980k346_je.htm&release=264.0.0&type=5)**  
    If you use API access tokens, you now receive email notification of their pending expiration.
- **[Define An SMTP Server For Customer and Platform Email Delivery](https://help.salesforce.com/s/articleView?id=commerce.rn_define_custom_email_server_w9763794_je.htm&release=264.0.0&type=5)**  
    With the 21.8 Release, you can now use a third-party mail server to send emails from Commerce Cloud to your shoppers and site administrators.