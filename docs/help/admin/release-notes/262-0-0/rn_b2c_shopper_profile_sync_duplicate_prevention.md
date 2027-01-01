---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7161b01752324fa153ccf5cef650b01839250987424df9ca0eae7f0bdce37165
title: Refine Duplicate Prevention for Shopper Profile Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_shopper_profile_sync_duplicate_prevention.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_shopper_profile_sync_duplicate_prevention.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d19c8086635adc9faaae7188d13c3119acd6c10a3af635d1fbabaed90ca6145f
description: Configure three matching rules and three corresponding duplicate rules to prevent duplicate person accounts when Shopper Profile Sync creates or updates shopper records. The updated three-rule model replaces the previous single matching rule and standard duplicate rule, which didn't cleanly distinguish guest records from registered records or let a newly registered shopper claim a prior guest account.
products:
  - Cross Cloud
release: "262"
---
# Refine Duplicate Prevention for Shopper Profile Sync

Configure three matching rules and three corresponding duplicate rules to prevent duplicate person accounts when Shopper Profile Sync creates or updates shopper records. The updated three-rule model replaces the previous single matching rule and standard duplicate rule, which didn't cleanly distinguish guest records from registered records or let a newly registered shopper claim a prior guest account.

**Where:** This change applies to Salesforce orgs connected to B2C Commerce through Shopper Profile Sync.

**How:** In your connected Salesforce org, from Setup, create the Registered Shopper, Guest Shopper, and Registered Claims Guest matching rules, and then create the three corresponding duplicate rules.

#### See Also

- [_Salesforce Help_: Set Up Person Account Duplicate Rules for Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_person_account_duplicate_rules_for_shopper_profile_sync.htm&type=5&language=en_US)