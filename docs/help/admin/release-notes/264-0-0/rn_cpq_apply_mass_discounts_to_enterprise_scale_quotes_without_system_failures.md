---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33f6fd48d5b5e01cabae991699491df6e86d3e4605e60c5d62255f2853c9ffce
title: Apply Mass Discounts to Enterprise-Scale Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cpq_apply_mass_discounts_to_enterprise_scale_quotes_without_system_failures.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_apply_mass_discounts_to_enterprise_scale_quotes_without_system_failures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9ed86ba4b03c6ac5fe539bf9a0c68908926741e2699ee81b2ccb070fe0d3bda
description: Provide an improved user experience to close and win large enterprise deals faster. Sales reps can apply mass discounts to quotes or orders that contain up to 50,000 line items and over 4,000 root items without interruptions. Previously the designated limit caused failures on large quotes. The CPQ_StartMassDiscountExpanded Integration Procedure slices root items into smaller chunks and processes them sequentially in the background across multiple batches using iterative looping counters.
products:
  - Cross Cloud
release: "264"
---
# Apply Mass Discounts to Enterprise-Scale Quotes

Provide an improved user experience to close and win large enterprise deals faster. Sales reps can apply mass discounts to quotes or orders that contain up to 50,000 line items and over 4,000 root items without interruptions. Previously the designated limit caused failures on large quotes. The CPQ\_StartMassDiscountExpanded Integration Procedure slices root items into smaller chunks and processes them sequentially in the background across multiple batches using iterative looping counters.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Communications, Media, and Energy & Utilities managed package.

**Who:** This feature is available to users with the Industries CPQ license.