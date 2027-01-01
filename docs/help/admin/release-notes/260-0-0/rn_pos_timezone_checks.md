---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 154c43fc4806e65388f393cef4247e304e41d941804ced391d178a0c9576b251
title: Prevent Store Closure Failures with Time Zone Checks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_pos_timezone_checks.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_timezone_checks.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4a3df27763aa5bcdfe7aefed797542ff47a90e0648df46e39593ac9b88674bc
description: Keep your store operations running smoothly by requiring time zone consistency between your POS devices and store location. If the device time zone doesn’t match your store’s time zone you can now block device logins. Previously, cross-time zone logins created business date mismatches that permanently blocked daily store closures and disrupted operations.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Prevent Store Closure Failures with Time Zone Checks

Keep your store operations running smoothly by requiring time zone consistency between your POS devices and store location. If the device time zone doesn’t match your store’s time zone you can now block device logins. Previously, cross-time zone logins created business date mismatches that permanently blocked daily store closures and disrupted operations.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Store Management** | **Store Settings** | **System**. Expand **Rollout**, and then turn on **Enforce POS to Match Store Time Zone**.

![POS CMS settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/commerce/rn_comm_262_timezone_toggle.png)

#### See Also

- [_Salesforce Help_: Store Creation Fields (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_creation_field_descriptions.htm&language=en_US)
- [_Salesforce Help_: Sync Device Time Zone and Store Time Zone (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_sync_timezone.htm&language=en_US)