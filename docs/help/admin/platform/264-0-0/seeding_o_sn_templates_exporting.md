---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f24feb35ebdad0bad03e504d3e719a774f153c556ef2a50f39845772f6c59df8
title: Exporting Anonymization Templates for ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_sn_templates_exporting.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_sn_templates_exporting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53b86f81b56e7b4b43cce9168c5ee7ce87474e52f6f40d0d13e50e3236213afe
description: The Anonymize application for ServiceNow lets you export anonymization templates for reviewing, auditing, and sharing with your organization.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Exporting Anonymization Templates for ServiceNow

The Anonymize application for ServiceNow lets you export anonymization templates for reviewing, auditing, and sharing with your organization.

The Anonymize application UI provides you with the capability to export an anonymization template - while a template is in view-only mode in the My Templates page, the Export option is available from the template's context menu.

The exporting of anonymization templates supports the following business needs:

- Review/QA of your organization’s data anonymization.
- Auditing of your organization’s management of/securing of its data environment.
- Sharing of your organization’s anonymization templates with other departments.

Here’s what you need to know about exported anonymization templates:

- Exported file type: .obt
- Exported file name format: Anonymize\_Template\_<template name>\_<export date-time>.obt
- For each anonymized table, the data exports for each of its anonymized columns (columns having the replacement value Skip are not exported):
    - Column Name
    - Column Value
    - Replacement Value