---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ed3554243165310392491c6e0702a655e257928dd7af9f36f8b9e6148582e25
title: Expand Field Type Compatibility for Copy Field Enrichments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_expand_field_type_compatibility_for_copy_field_enrichments.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_expand_field_type_compatibility_for_copy_field_enrichments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80647765c8c16d606179291d0a9d294c7b2ba42f061db5858fbd716697f935d8
description: Copy Field Enrichments now supports mapping between more field types, such as Number to Text or Integer to Percent. Standard Salesforce API casting handles the conversion automatically. Previously, Copy Field Enrichments required an exact match between the source and target field types, often forcing admins to build intermediate formula fields to handle type conversion.
products:
  - Cross Cloud
release: "264"
---
# Expand Field Type Compatibility for Copy Field Enrichments

Copy Field Enrichments now supports mapping between more field types, such as Number to Text or Integer to Percent. Standard Salesforce API casting handles the conversion automatically. Previously, Copy Field Enrichments required an exact match between the source and target field types, often forcing admins to build intermediate formula fields to handle type conversion.

**Where:** This change applies to Data 360 Developer, Enterprise, Performance, and Unlimited editions.

**Why:** The exact 1:1 type match blocked safe, common conversions and pushed extra complexity into the CRM in the form of intermediate formula fields. Relying on standard Salesforce API casting removes that workaround and lets admins map fields directly.

**How:** In the Field Mapping component, the Target Field dropdown now lists all CRM fields that are compatible with the selected Data Cloud source field type. If the source value is empty, Copy Field Enrichments clears the target field instead of applying its default value. Review target field limitations, such as character length, when mapping from broadly typed source fields to avoid unexpected row-level failures.