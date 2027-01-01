---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d423875a37d457bab491ebdc315fcfc2ada0be83d7969ce017079f00f73ea07
title: Connect Companion Sandboxes Without Manual Metadata Cleanup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_dc1_hydratable_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_dc1_hydratable_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 830bf9bb6644d4f2f8d073ae624915dc2716b5cf469b7b149d4504c6c3d4d088
description: Eliminate time-consuming metadata cleanup when connecting companion sandboxes to a Data Cloud One Home org sandbox. If companion sandbox orgs are created or refreshed after October 09, 2026, you can usually retain metadata in the companion org sandbox when establishing the companion connection.
products:
  - Cross Cloud
release: "264"
---
# Connect Companion Sandboxes Without Manual Metadata Cleanup

Eliminate time-consuming metadata cleanup when connecting companion sandboxes to a Data Cloud One Home org sandbox. If companion sandbox orgs are created or refreshed after October 09, 2026, you can usually retain metadata in the companion org sandbox when establishing the companion connection.

**Where:** This change applies to Developer, Enterprise, Performance, and Unlimited editions.

**When:** This feature is available in Winter ’27 starting the week of October 09, 2026.

**Why:** This feature enhances the companion sandbox connection experience when your companion production org is already connected. You can establish a connection without manual cleanup when you:

- Connect a new sandbox created from the companion production org.
- Connect a refreshed sandbox created from the companion production org.

This change applies only to companion sandbox lifecycle events. Existing approaches for home org sandbox lifecycle events remain the same.

**How**: From your Home org sandbox, initiate a connection to the companion org sandbox. The metadata begins syncing immediately as long as there's no metadata drift between the two orgs. If the metadata has already drifted, download the error log to identify drifted metadata, and then delete only the drifted metadata. After this selective deletion, metadata syncing will auto-resume.