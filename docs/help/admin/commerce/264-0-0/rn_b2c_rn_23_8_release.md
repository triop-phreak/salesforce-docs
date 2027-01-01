---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdea1a05e3449243754cbaa914bf5f016740127c452d135ad8632145a49b606a
title: 23.8 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_23_8_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_23_8_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5eb7324a515456023665aa785f4fea3face5983e9ab5cf6ef3bb16ab23909817
description: The B2C Commerce 23.8 release occurs July 20, 2023 through August 22, 2023.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 23.8 Release

The B2C Commerce 23.8 release occurs July 20, 2023 through August 22, 2023.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Get Accurate Allocation Amounts with a Null Allocation Payload](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_get_accurate_allocatin_amounts.htm&release=264.0.0&type=5)**  
    `PATCH and PUT /product_inventory_records/{product_id}` now supports a null allocation payload while keeping accurate account of product allocation amounts and allocation reset date. Previously, sending a Patch or Put call to set a custom inventory record attribute using a null `allocation` payload resulted in an invalid reset date.
- **[Support for Correct Ad Attribution](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_facebook_ad_attribution_release.htm&release=264.0.0&type=5)**  
    B2C Commerce now sends FPC and FBP cookie Ids in the server-side purchase event to Facebook. This enhancement supports deduplication of purchase events and enables correct Facebook ad attribution. Facebook ad attribution enables you to measure and understand the impact of your ads across multiple publishers, channels, and devices.
- **[Improve Readability for Exported Custom Attributes of Type Number](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_improve_readibility_of_custom_attributes.htm&release=264.0.0&type=5)**  
    Custom attributes of type number are exported to a `xsd:double` compatible format for XML exports. To better support use cases where `xsd:decimal` is assumed, B2C Commerce now exports values that are also compatible to `xsd:decimal`. This change supports a well-defined range of numbers that don’t need scientific notation. In terms of persistency/database the supported values are zero, as well as positive and negative fixed numbers with absolute values from 1.0E-130 to but don’t include 1.0E126. NaN, Infinity, and -Infinity aren’t supported.
- **[Prevent Scheduled Instance Backups on Production and Development Instances](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_prevent_scheduled_instantce_backups.htm&release=264.0.0&type=5)**  
    Scheduled instance backups are available only for staging instances. Existing configurations on PRD and DEV have been removed and a new custom job is now available for each configuration.