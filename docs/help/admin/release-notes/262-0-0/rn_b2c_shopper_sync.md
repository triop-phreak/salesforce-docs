---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3e47ce020560c1e535cd9c82dfe793cdc0a2398ce5c39403d333c15f19ba99d
title: Establish Person Accounts for Shoppers with Shopper Profile Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_shopper_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_shopper_sync.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c9b2871387c7169a7cf6c6b019b5c573a2f082a4c1faeef9004564359a6bffe
description: Shopper Profile Sync connects your B2C Commerce shopper data with account records for use with other Salesforce apps. This native integration replaces custom code and manual tools with an automated system that syncs registered shoppers as person accounts or contacts. The sync adds or updates contact and account IDs on the B2C shopper profile. By anchoring shopper identities across the Salesforce Platform, you provide the foundational data needed to power Agentforce actions, personalized service, and loyalty programs.
products:
  - Cross Cloud
release: "262"
---
# Establish Person Accounts for Shoppers with Shopper Profile Sync

Shopper Profile Sync connects your B2C Commerce shopper data with account records for use with other Salesforce apps. This native integration replaces custom code and manual tools with an automated system that syncs registered shoppers as person accounts or contacts. The sync adds or updates contact and account IDs on the B2C shopper profile. By anchoring shopper identities across the Salesforce Platform, you provide the foundational data needed to power Agentforce actions, personalized service, and loyalty programs.

**Where:** This change applies to B2C Commerce.

**Who:** Users who manage this sync need admin permission in both Business Manager and the associated Salesforce org.

**How:** In Business Manager, from App Launcher, go to **Administration** | **Global Preferences** | **Salesforce Connection**. If you haven’t already connected your B2C Commerce instance to your Salesforce org, follow the setup flow. Then, turn on Shopper Profile Sync, map shopper and person accounts attributes, and turn on auto-sync to begin scheduled data syncs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note In the June release, the AccountId field doesn’t sync to the shopper profile for existing Person Accounts. Support for this field is planned for a future release. For integration use cases, use the Contact ID of person accounts, which is synced to the shopper profile.

#### See Also

- [_Salesforce Help_: Connect Your B2C Commerce Instance to Salesforce](https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&language=en_US)
- [_Salesforce Help_: Shopper Profile Sync (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=cc.unified_shopper_profile_sync.htm&language=en_US)