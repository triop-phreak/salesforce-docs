---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de7dbe4bd85d25c34094ac1fa681c0670c3eb1ff9479330e7ee9294e72e71952
title: Find and Fix Record Lock Contention with the RowLock Event Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_em_rowlock_event_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_rowlock_event_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abedc56698f153e1ad718ffef012591179593e73119373a0c950cf8fd54020af
description: Event Monitoring now logs a RowLock event every time a transaction fails with an UNABLE_TO_LOCK_ROW error, captured in full, with no sampling or aggregation. Use it to pinpoint records and see exactly which objects and transactions are colliding, so you can resolve lock contention faster.
products:
  - Cross Cloud
release: "264"
---
# Find and Fix Record Lock Contention with the RowLock Event Type

Event Monitoring now logs a RowLock event every time a transaction fails with an `UNABLE_TO_LOCK_ROW` error, captured in full, with no sampling or aggregation. Use it to pinpoint records and see exactly which objects and transactions are colliding, so you can resolve lock contention faster.

**Where:** This change applies to Lightning Experience in Enterprise, Professional, Unlimited, and Developer editions.

**Who:** This change is available to users with the Event Monitoring or Salesforce Shield license.