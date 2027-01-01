---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 326cee40a7c141f60cc20f991e5c7fa77386646e2e8d126106570211337c287b
title: Complete Unarchive Operations When Owners Are Inactive
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_262_archive_integration_user_inactive_owners.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_262_archive_integration_user_inactive_owners.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97086f72c3a976429bac9f8e22b913d897451dc839f09ab520d816bb35dea75d
description: Complete unarchive operations even when the original record owner is inactive. Archive automatically assigns the record to the Integration User and retries the operation, eliminating manual reassignment steps.
products:
  - Cross Cloud
release: "262"
---
# Complete Unarchive Operations When Owners Are Inactive

Complete unarchive operations even when the original record owner is inactive. Archive automatically assigns the record to the Integration User and retries the operation, eliminating manual reassignment steps.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with the Archive add-on license. This change applies to both Archive 2.0 and the Archive managed package.

**Why:** Previously, unarchive operations failed when the original record owner was inactive, requiring manual intervention to reassign ownership before retrying. This setting eliminates that manual step, helping unarchive operations complete successfully.

**How:** In Archive Settings, go to the **Unarchive** tab and select the **Integration User for Inactive Owners** checkbox. When enabled, Archive automatically assigns records to the Integration User when the original owner is inactive.

#### See Also

- [_Salesforce Help_: Configure Archive Settings](https://help.salesforce.com/s/articleView?id=xcloud.archive_configure_archive_settings.htm&type=5&language=en_US)