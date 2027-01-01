---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bc25ebcbd3e9e68b523086fb19394594e61e0a72e394269bba8b3324dc9f122
title: Skip Unchanged Records in Activation-Triggered Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_incremental_refresh.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_incremental_refresh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 581731b143bd3f15268e64ac1111438bc9e0967be548492c948e1c7b02927a38
description: Activation-triggered flows now follow the incremental refresh setting specified in the activation. The flow skips unchanged records and processes only records that were added or updated since the last refresh. Previously, activation-triggered flows always processed all added, existing, and updated records regardless of the refresh type.
products:
  - Cross Cloud
release: "264"
---
# Skip Unchanged Records in Activation-Triggered Flows

Activation-triggered flows now follow the incremental refresh setting specified in the activation. The flow skips unchanged records and processes only records that were added or updated since the last refresh. Previously, activation-triggered flows always processed all added, existing, and updated records regardless of the refresh type.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**How:** With incremental refresh, the exclusion options on your activation control which records the flow processes.

- If you clear **Exclude records modified since the last refresh**, the flow processes added and updated records.
- If you select **Exclude records modified since the last refresh**, the flow processes only added records.
- The **Exclude records removed since the last refresh** option doesn't affect the flow. Activation-triggered flows never process removed records.

Flows that use full refresh activations don't change. Flows that use activations with full refreshes still process added, existing, and updated records.

To skip unchanged records, when you define an activation, select **Incremental Refresh**. To skip updated records, also select **Exclude records modified since the last refresh**. Activation-triggered flows that use an incremental refresh activation stop processing existing records automatically. Flows that use the activation are automatically affected by this setting. You don't need to modify any flows.