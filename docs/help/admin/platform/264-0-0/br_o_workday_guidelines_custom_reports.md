---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38fff579cda4b76d90ce6bf38858bede5fec88bcc15828ef6014724804c41863
title: Guidelines for Creating Custom Reports in Backup & Recover for Workday
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_workday_guidelines_custom_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_workday_guidelines_custom_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da8ab713819e3a36bbd9a09bfafaa9c5f4c5265af0a85e5e48daeee1c6e5d659
description: When you create custom reports in Backup & Recover for Workday, keep these points in mind.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Guidelines for Creating Custom Reports in Backup & Recover for Workday

When you create custom reports in Backup & Recover for Workday, keep these points in mind.

The following guidelines must be followed when creating custom reports:

- Reports must be marked “Advanced”.
- Reports must be marked "Enable As Web Service".
- A WorkdayID is a unique key for every object in Workday. Select the WorkdayID for each object selected in the custom report. This applies to both primary and secondary objects.
- Do not select both "object" and "self reference object". Doing so may create duplicate rows.
- Do not change the default value of “Column Heading Override XML Alias“ when creating reports for both columns and groups.
- When attachments are selected in the report, add the following columns:
    - Base64\_Image\_Data
    - Content\_Type
    - File Name