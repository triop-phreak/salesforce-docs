---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cc9afb81de3155814f43124b3e82bcefabc52387f29ee0d98728a84a2a8fbee
title: Extend Code Upload Protection to Source Code Folders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_code_upload_protection.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_code_upload_protection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85983216c3477e88f0a04f7f18583c0f40696af58964398554d1bb154f6be36c
description: "The safeguard for source code folders covers every writing method on file-upload connections, including PUT, MKCOL, DELETE, COPY, MOVE, PROPPATCH, POST, and PATCH. Previously, protection covered only PUT. Production instances blocked PUT, and staging instances required two-factor authentication with login credentials and a certificate. Production and staging instances now apply that same rule to every writing method. Development instances, previously open like sandboxes, now match production instances: direct code uploads are blocked, and you update code by replicating it from staging."
products:
  - Cross Cloud
release: "264"
---
# Extend Code Upload Protection to Source Code Folders

The safeguard for source code folders covers every writing method on file-upload connections, including PUT, MKCOL, DELETE, COPY, MOVE, PROPPATCH, POST, and PATCH. Previously, protection covered only PUT. Production instances blocked PUT, and staging instances required two-factor authentication with login credentials and a certificate. Production and staging instances now apply that same rule to every writing method. Development instances, previously open like sandboxes, now match production instances: direct code uploads are blocked, and you update code by replicating it from staging.

**Where:** This change applies to B2C Commerce development, staging, and production instances. Sandbox instances are not included.

**When:** This change is available in patch 26.10.1.22\_CL.

**How:** Replicate code from staging to update a development instance. Writing methods that target source code folders are blocked on production and development instances. On staging, complete two-factor authentication with your login credentials and a certificate before those methods succeed.