---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cc93c0f38c0e406033d70e12dc526bfec73e3993f58a066e534940f0011835c
title: Define Constraints for Quote Groups and Ramp Segments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_product_configurator_rules_for_quote_groups_and_ramp_segments.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_rules_for_quote_groups_and_ramp_segments.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1a8286387332c5c4fd5bbbb3689f793e18cac6d5e2bf6aae73e82701ae760b5
description: In Constraint Rules Engine, define constraints that apply to products in a group to get more precise control over complex quotes. Define constraints for a specific segment in a ramp deal for accurate product combinations, validation, and pricing within a quote group or a ramp segment.
products:
  - Cross Cloud
release: "262"
---
# Define Constraints for Quote Groups and Ramp Segments

In Constraint Rules Engine, define constraints that apply to products in a group to get more precise control over complex quotes. Define constraints for a specific segment in a ramp deal for accurate product combinations, validation, and pricing within a quote group or a ramp segment.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** To define a constraint for a group, use the `SalesTransactionGroup` attribute to create a virtual group.