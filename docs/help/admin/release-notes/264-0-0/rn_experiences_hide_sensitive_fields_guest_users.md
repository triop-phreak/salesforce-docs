---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f695cc7a4cff4e4fcacbeaefe2f33da6eae928368b1d08cbb709aab6ed9aa75
title: Pinpoint Fields with Sensitive Data to Hide from Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_experiences_hide_sensitive_fields_guest_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_hide_sensitive_fields_guest_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc55fcdf75895b2e6fdf1436754c09ea666bd573dc68267c8c27bc7dc1d72ffc
description: A new warning icon next to field names in the Guest User Sharing Rule Access Report identifies fields that potentially expose sensitive or personal information. For example, on the account object, the icon flags fields with revenue data or address and contact information. You can review these fields case by case to decide whether to change their sharing rules to hide the fields—and their data—from unauthenticated users.
products:
  - Cross Cloud
release: "264"
---
# Pinpoint Fields with Sensitive Data to Hide from Guest Users

A new warning icon next to field names in the Guest User Sharing Rule Access Report identifies fields that potentially expose sensitive or personal information. For example, on the account object, the icon flags fields with revenue data or address and contact information. You can review these fields case by case to decide whether to change their sharing rules to hide the fields—and their data—from unauthenticated users.

**Where:** This change applies to [Aura and LWR sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) accessed through Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

**How:** From Salesforce Setup, enter Guest User in the Quick Find box and select **Guest User Sharing Rule Access Report**. Select a site and, for each object, review the flagged fields to determine whether to update their sharing rules to hide these fields from guest users.

![Guest User Sharing Rule Access Report showing potentially sensitive fields on the Account object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/experience_cloud/rn_264_experiences_sharing_rules_report.png)

#### See Also

- [Conceal Personal Information Fields from Guest Users (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_conceal_pii_guests.htm&release=264.0.0&type=5 "Set field visibility for guest users without affecting your settings for other external users. Turn on Independent Guest Field Masking to hide certain fields specifically from guest users. This update adds a new Guest_PersonalInfo_EPIM field set so that you can secure guest-facing fields without changing what portal users see.")
- [_Salesforce Help_: Review Guest User Object, Record, and Field Access for Sites](https://help.salesforce.com/s/articleView?id=platform.networks_guest_user_access_verification.htm&type=5&language=en_US)