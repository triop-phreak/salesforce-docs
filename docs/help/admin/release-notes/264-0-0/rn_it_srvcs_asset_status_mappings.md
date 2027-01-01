---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8adedcb96f4271dc878ecec21f985deb02b68f19c60138c586d92cee856ebec6
title: Map Asset Statuses to Lifecycle Processes and Inventory Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_srvcs_asset_status_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_asset_status_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a764199c3d8cdc242a261192a29797768ba38268a483da1967a54163e4081e02
description: Map custom asset status values to standardized categories, inventory quantities, lifecycle transitions, and search filters through a centralized setup interface. Without custom code, define how each status affects inventory availability, automatic status transitions, and asset search filters to ensure accurate operational tracking.
products:
  - Cross Cloud
release: "264"
---
# Map Asset Statuses to Lifecycle Processes and Inventory Tracking

Map custom asset status values to standardized categories, inventory quantities, lifecycle transitions, and search filters through a centralized setup interface. Without custom code, define how each status affects inventory availability, automatic status transitions, and asset search filters to ensure accurate operational tracking.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with IT Service.

**Who:** To configure status-mapping rules, you need the Hardware Asset Management - Asset Manager permission. To create custom asset statuses, you need the Customize Application permission.

**Why:** Previously, downstream features such as inventory calculations and lifecycle transitions relied on hardcoded statuses, forcing you to use complex Metadata API configurations to map custom statuses. Now, you define how custom statuses interact with inventory quantities, status categories, and search filters through the UI, so your organization keeps inventory accurate and compliance reporting scalable without API-level custom code.