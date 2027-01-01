---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dd0764386c68c8551dda2cbead0ed63afbd9769c18c611cbd0ef7e558ef7c99
title: Complete Pending Cloudflare Migrations for Content Delivery Networks (CDN)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_general_cdn_migration_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_general_cdn_migration_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27c5f66f735cb4d8550839e307a34077c97dbf5a48308befbdd036dad594f855
description: Experience sites migrating to Cloudflare that have pending activations are automatically canceled after 30 days. Your site continues running on the current provider without interruption.
products:
  - Cross Cloud
release: "264"
---
# Complete Pending Cloudflare Migrations for Content Delivery Networks (CDN)

Experience sites migrating to Cloudflare that have pending activations are automatically canceled after 30 days. Your site continues running on the current provider without interruption.

**Where:** This feature is available in Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1.

**How:** To activate your pending migration, go to the domain and click Activate when the provisioning process completes. If an activation is canceled, edit your domain, update the CDN partner to Cloudflare, and begin the activation process again.