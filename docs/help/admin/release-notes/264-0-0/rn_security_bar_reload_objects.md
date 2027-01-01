---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 365b532a9c18cabcc6b78fb604de6e5245d8298408425c5e5bfa2bf35792adde
title: Reload Failed Child Objects Before Running a Restore
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_bar_reload_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_bar_reload_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 399a0a625c637084938270f2ef3e3b9b07a5f8c88cf46f8bca45038b6659d937
description: When you run a restore that includes child objects, some objects can fail to load. Reload failed child objects without restarting the restore activity, and include them before you run the restore. Previously, objects that failed to load were excluded from the restore.
products:
  - Cross Cloud
release: "264"
---
# Reload Failed Child Objects Before Running a Restore

When you run a restore that includes child objects, some objects can fail to load. Reload failed child objects without restarting the restore activity, and include them before you run the restore. Previously, objects that failed to load were excluded from the restore.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions.

**How:** In the preview restore, select a failed object and click **Reload Objects**.