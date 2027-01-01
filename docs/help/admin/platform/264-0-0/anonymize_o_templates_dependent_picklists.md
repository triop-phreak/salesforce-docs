---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6793bd83340a4e9afe7d1e9e7070a9470feb7433c535d76b0358fd51ba66e50
title: Dependent Picklists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/anonymize_o_templates_dependent_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_dependent_picklists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ae21869dc500b0a34d8a6e88d7495aac09c53189779654a46a9c4f199cf29cb
description: When a field of type picklist (level 1) has one or more dependent child fields of type picklist (level 2 - level <n>), the UI updates the child fields' Replace with field option.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Dependent Picklists

When a field of type picklist (level 1) has one or more dependent child fields of type picklist (level 2 - level <n>), the UI updates the child fields' Replace with field option.

Update the child field's Replace with field with the identical option as its parent field's Replace with field option.

- Parent: Skip <-> Child: Skip
- Parent: Clear <-> Child: Clear
- Parent: Picklist <-> Child: Picklist
- Exception: When the parent field has its Replace with field option set to Custom…, then its child field's Replace with field option is set to Picklist.