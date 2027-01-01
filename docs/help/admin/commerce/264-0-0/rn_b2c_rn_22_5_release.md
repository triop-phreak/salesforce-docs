---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af096b96292703cd6fc53a5f9c5646b27afcef4331ab1d730e9650e20d9a3170
title: 22.5 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_22_5_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_22_5_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdedbd1e060b27c766ed693b20ad7c83228a6071d1efccc284e51b8b2158be16
description: The B2C Commerce 22.5 release occurs April 7, 2022 through May 17, 2022.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 22.5 Release

The B2C Commerce 22.5 release occurs April 7, 2022 through May 17, 2022.

Stay current with all the important B2C Commerce product updates by reviewing the release notes! For a closer look at the features and enhancements in this release, watch the [22.5 Product Release Preview](https://salesforce.vidyard.com/watch/yy1GpS1zsKHDxVEDPZJhzr?) video or [download](https://org62.my.salesforce.com/sfc/p/#000000000062/a/3y000001USCE/5CQHQyrdWJiFkxM8e7M0U8fyJgIFE9vyEZdoITcHmAM) a PDF of the Preview.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Add Klarna as a Payment Option](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_add_klarna_to_payments_je.htm&release=264.0.0&type=5)**  
    Commerce Payments now supports Klarna as a Multi-step payment option. You can offer shoppers the option to buy now and pay later. The Klarna payment option makes it convenient for shoppers to purchase items in all price ranges.
- **[Set Commerce Payment Credential Storage](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_payments_credential_storage_je.htm&release=264.0.0&type=5)**  
    Commerce Payments now supports payment card credential storage. The Payment card credential storage. There are two settings.
- **[Manage On-Demand Sandboxes with the Operations Scheduler](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_operations_scheduler_je.htm&release=264.0.0&type=5)**  
    Use the Control Center Operations Scheduler to start and stop on-demand sandbox (ODS) instances within a realm. By scheduling ODS starts and stops, you can control the usage of ODS credits. The Operations Scheduler is a convenient UI-based tool. Developers can still use the swagger UI or the Sandbox API to schedule operations.
- **[Use Primitive Data Types Only with Job Context](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_use_primitive_data_types_je.htm&release=264.0.0&type=5)**  
    Jobs that store non-primitive data types of values, for example, arrays and objects, in `dw.job.JobExecution.getContext()` now fail. Previously, the job logged a warning, ignored the invalid value, and continued.