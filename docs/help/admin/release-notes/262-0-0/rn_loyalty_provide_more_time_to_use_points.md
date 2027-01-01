---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 818a8c5334d2267d0db74d2c04508be4786e60f54adc21606e0b456111dc16c1
title: Provide Members More Time to Use Activity-Based Points
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_loyalty_provide_more_time_to_use_points.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_provide_more_time_to_use_points.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eddce116dcaa0b94af7b46c72a44f1893f02e99f0bdd8a76d8a3a729f282e4c4
description: Provide members more flexibility by adding a grace period to their point expiration dates, or by exempting points from expiration. Define reinstatement windows so your customer service representatives can easily reinstate points that expired within a time frame. Define different grace periods and reinstatement windows based on currency type and tier.
products:
  - Cross Cloud
release: "262"
---
# Provide Members More Time to Use Activity-Based Points

Provide members more flexibility by adding a grace period to their point expiration dates, or by exempting points from expiration. Define reinstatement windows so your customer service representatives can easily reinstate points that expired within a time frame. Define different grace periods and reinstatement windows based on currency type and tier.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Loyalty Management.

**How:** From the Loyalty Program Currency page of a redeemable currency that uses the activity-based expiration model, create Loyalty Program Currency Extension Period records. Clone and activate these Data Processing Engine definitions: the Identify and Update Activity Dates for Loyalty Program Members definition and the Expire with Grace Period Activity Based Non-Qualifying Points definition. Then, schedule the definitions to run periodically based on your business requirements. To reinstate expired points, run the Reinstate Points invocable action.

#### See Also

- [_Salesforce Help_: Set Up Points Extension and Reinstatement](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_set_up_points_extension_and_reinstatement.htm&language=en_US)