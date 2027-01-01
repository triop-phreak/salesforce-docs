---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3072537856d6762195744083b670d162f47958eace1925327e005a9d9565f948
title: Choose How Archive Policies Handle Unsupported Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_archive_skip_unsupported_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_skip_unsupported_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86e16df4c065844d609f8f5cd0f7d3c5336f0a08117cdcc2e72bd291e31c026b
description: Control whether archive policies fail or continue when they encounter unsupported child objects. An Archive Settings toggle gives you the choice between policy failures that protect data integrity (default) or automatic skipping that prevents failures but can cause data loss. Archive excludes non-creatable objects from policies because archived data can't be unarchived if the object doesn't support record creation.
products:
  - Cross Cloud
release: "262"
---
# Choose How Archive Policies Handle Unsupported Objects

Control whether archive policies fail or continue when they encounter unsupported child objects. An Archive Settings toggle gives you the choice between policy failures that protect data integrity (default) or automatic skipping that prevents failures but can cause data loss. Archive excludes non-creatable objects from policies because archived data can't be unarchived if the object doesn't support record creation.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions in Archive 2.0 and the Archive managed package.

**Why:** Previously, when policies encountered unsupported child objects, they failed and you had to adjust policies manually. However, when the **Unsupported Child Object Handling** setting is on, archive policies skip unsupported child objects even when Salesforce would otherwise delete or block them to maintain referential integrity. This automatic skipping can cause data loss or orphaned relationships when you archive root records.

**How:** In the Archive app, go to the **Settings** tab and toggle **Unsupported Child Object Handling**. Turn on this setting to skip unsupported objects automatically and prevent policy failures. When enabled, policies skip unsupported child objects and continue archiving. When disabled (default), policies fail when they encounter an unsupported child object.

#### See Also

- [_Salesforce Help_: Configure Archive Settings](https://help.salesforce.com/s/articleView?id=xcloud.archive_configure_archive_settings.htm&type=5&language=en_US)