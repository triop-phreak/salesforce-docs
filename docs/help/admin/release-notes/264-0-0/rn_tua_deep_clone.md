---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b59971963dce39a2f0cb79a4a68e884ea90727d9ea33b7bc4895bf63f9607b9
title: Clone Assets and Their Lineage for Safe, Isolated Editing in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_deep_clone.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_deep_clone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ea15b54a300d92ea8f26a11655d1a2c0a8fee15f3399f4123c62d360950ab10
description: "Deep cloning copies a dashboard or visualization together with chosen parts of its lineage, re-pointing all references to the new copies so nothing breaks. Before committing, a preview shows exactly how many assets will be created. The operation is atomic: if any part fails, the entire clone rolls back with no partial copies left behind."
products:
  - Cross Cloud
release: "264"
---
# Clone Assets and Their Lineage for Safe, Isolated Editing in Tableau Next

Deep cloning copies a dashboard or visualization together with chosen parts of its lineage, re-pointing all references to the new copies so nothing breaks. Before committing, a preview shows exactly how many assets will be created. The operation is atomic: if any part fails, the entire clone rolls back with no partial copies left behind.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** Select **Clone** from a dashboard or visualization. Select the workspace to clone the asset into; the default workspace is the one you're currently in. Choose which lineage to include (for example, a visualization with its semantic data model), review the asset count preview, then confirm to start the clone. Copies are auto-named with a "copy" suffix and placed in a target workspace you choose.