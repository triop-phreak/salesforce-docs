---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a7c3ce7591f1d148ae6a276e74fd3b4cce73050844fa9549829b71f50aa30f2
title: Pinpoint Fields with Sensitive Data to Hide from Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_experiences_hide_fields_guest_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_hide_fields_guest_users.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9a13f7e374636c9558f2ebfb9ff3c22590e9c6c7901beb2324c91ca22cb7882
description: A new warning icon next to field names in the Guest User Sharing Rule Access Report identifies fields that potentially expose personal information. For example, on the account object, the icon flags fields with revenue data or address and contact information. You can review these fields case by case to decide whether to change their sharing rules to hide the fields—and their data—from unauthenticated users.
products:
  - Cross Cloud
release: "262"
---
# Pinpoint Fields with Sensitive Data to Hide from Guest Users

A new warning icon next to field names in the Guest User Sharing Rule Access Report identifies fields that potentially expose personal information. For example, on the account object, the icon flags fields with revenue data or address and contact information. You can review these fields case by case to decide whether to change their sharing rules to hide the fields—and their data—from unauthenticated users.

**Where:** This change applies to [Aura and LWR sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) accessed through Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

**How:** From Salesforce Setup, enter Guest User in the Quick Find box and select **Guest User Sharing Rule Access Report**. Select a site and, for each object, review the flagged fields to determine whether to update their sharing rules to hide these fields from guest users.

![Guest User Sharing Rule Access Report showing potentially sensitive fields on the Account object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/experience_cloud/rn_262_experiences_sharing_rules_report.png)

#### See Also

- [_Salesforce Help_: Review Guest User Object, Record, and Field Access for Sites](https://help.salesforce.com/s/articleView?id=platform.networks_guest_user_access_verification.htm&type=5&language=en_US)