---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00678641b4addfe92598852914ad6c52c2073d53c4ab9d4cab4005d271cd74c5
title: Protect Your Billing Integrity by Enforcing IT Hardware Asset Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_srvcs_asset_eligibility_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_asset_eligibility_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 292692cfcb8c9c76f1b90a25ff1dd234ce8907f468f22fb6df6ddf09db66e985
description: Fence your hardware asset management lifecycle processes to run strictly on eligible IT hardware assets. By replacing scattered validation checks with a centralized mechanism, your organization ensures consistency across all workflows and APIs. This guardrail prevents accidental bulk modifications to non-hardware domains and blocks untagged assets from bypassing metering.
products:
  - Cross Cloud
release: "264"
---
# Protect Your Billing Integrity by Enforcing IT Hardware Asset Scope

Fence your hardware asset management lifecycle processes to run strictly on eligible IT hardware assets. By replacing scattered validation checks with a centralized mechanism, your organization ensures consistency across all workflows and APIs. This guardrail prevents accidental bulk modifications to non-hardware domains and blocks untagged assets from bypassing metering.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with IT Service.

**Who:** To manage and run these lifecycle operations, you need a Hardware Asset Management permission set, such as Asset Manager, Inventory Manager, or IT Fulfiller.

**Why:** Centralized validation integrates directly into standard refresh, reclaim, and disposal flows, automatically skipping and flagging ineligible records during bulk operations.