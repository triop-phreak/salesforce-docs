---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10c26529117e161f75efec211245bdf6c43226f116ef7cac4e1885258147f945
title: Keep Primary Household Data in Sync Automatically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_npc_primary_household_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_npc_primary_household_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 026f8c415ec0b9a46ce92f7c0d2cb886956a052699c9e6fa39ebc678cc4a1e10
description: Keep each person account's primary household account accurate without manual effort. Turn on Primary Household Synchronization to update the mapped Primary Household Field automatically when a person account's household relationship changes. Use the new Create Households for Person Accounts invocable action to build custom household automation in Apex, Flow, or through REST API.
products:
  - Cross Cloud
release: "264"
---
# Keep Primary Household Data in Sync Automatically

Keep each person account's primary household account accurate without manual effort. Turn on Primary Household Synchronization to update the mapped Primary Household Field automatically when a person account's household relationship changes. Use the new Create Households for Person Accounts invocable action to build custom household automation in Apex, Flow, or through REST API.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Nonprofit Cloud with the Automatic Household Creation and Naming add-on.

**When:** This feature releases the week of November 16, 2026.

**Who:** Admins of Nonprofit Cloud can turn on Primary Household Synchronization and build custom household automation with the Create Households for Person Accounts invocable action.

**How:** From Setup, search for Household, and under **Group Membership** select **Household Automation**. Turn on **Primary Household Synchronization**. Whenever household relationships change in an account contact relationship, Salesforce automatically updates the mapped Primary Household field on the account with the primary household account. Use the Create Households for Person Accounts invocable action in Apex, Flow, or through REST API to create households programmatically.

#### See Also

- [_Salesforce Help_: Fundraising Invocable Actions in Nonprofit (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_invocable_actions.htm&language=en_US)
- [_Salesforce Help_: Automatically Sync the Primary Household Field for Person Accounts (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_primary_household_synchronization.htm&language=en_US)