---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79d64904a3444d8c87e330af2b51434fdf38b5526b93461218bae8164c7a0742
title: Generate Context-Rich Sequence Patterns with Dynamic Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing_dynamic_sequence_patterns.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_dynamic_sequence_patterns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78af87570fb94239a4827d246a2b7a2f92ed4b42997fb153dacfd2184d898487
description: Embed standard or custom fields from target objects, such as invoice and credit memo, into sequence patterns to encode business context into sequence numbers. Combine dynamic fields with static text to create numbering formats that support compliance and operational requirements.
products:
  - Cross Cloud
release: "264"
---
# Generate Context-Rich Sequence Patterns with Dynamic Fields

Embed standard or custom fields from target objects, such as invoice and credit memo, into sequence patterns to encode business context into sequence numbers. Combine dynamic fields with static text to create numbering formats that support compliance and operational requirements.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Billing license.

**Who:** To create sequence policies, you need the Billing Admin permission set.

**How:** From Setup, use the Quick Find box to find and select **Billing Settings**. To assign sequential numbers to invoice records, configure gapless sequential numbering for Billing.

To create sequence policies, from the App Launcher, find and select **Sequence Policies**. When you define sequence patterns for the selected target object, select fields to include in the pattern.