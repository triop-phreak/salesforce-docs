---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 686c875c1d549eebf68f4eabd5a09b439a94a842ab076106ca6975d8d0fb59c2
title: Synchronize Restocking Fee Data with Salesforce Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_restocking_oms.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_restocking_oms.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb0cbfa4bab3815a66ac93f2a7eac2cfbc15eca8bc86b4ad80d2dd7309bb5c8d
description: Eliminate manual reconciliation and keep your order and payment records accurate by posting restocking fee details directly to Salesforce Order Management. Gain precise visibility into custom payment attributes throughout the refund process, giving your finance and operations teams the real-time data they need to act faster and close the books with confidence.
products:
  - Cross Cloud
release: "262"
---
# Synchronize Restocking Fee Data with Salesforce Order Management

Eliminate manual reconciliation and keep your order and payment records accurate by posting restocking fee details directly to Salesforce Order Management. Gain precise visibility into custom payment attributes throughout the refund process, giving your finance and operations teams the real-time data they need to act faster and close the books with confidence.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Integrations | OMS Configuration**. Edit an OMS configuration and map the Refund Fee Amount POS field under **Payment Field Mappings**.

![OMS Configuration Screen in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_pos_omsPayments.png)

#### See Also

- [_Salesforce Help:_ Supported Refund Fees (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_supported_refund_fees.htm&language=en_US)
- [_Salesforce Help:_ Configure the Salesforce (SF) Order Management System (OMS) in CMS (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_sf_int_sfoms.htm&language=en_US)