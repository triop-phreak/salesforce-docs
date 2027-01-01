---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23720de7fb7b046c8355fff74deeb0b40da6398efb698bb71904664eab05acfe
title: Export and Import Translated Files with Ease
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_globalization_export_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_globalization_export_import.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bc1c8846f2e67dba47791426da0278d6f5b54e98facb6d199dabe96b6de05da
description: Reduce metadata translation file size and complexity with export filters. Now, you can filter metadata translation files for export from the Translation Workbench when you select metadata components and date ranges. To improve the import experience, when you import translated files that contain invalid records, the valid records are imported.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Export and Import Translated Files with Ease

Reduce metadata translation file size and complexity with export filters. Now, you can filter metadata translation files for export from the Translation Workbench when you select metadata components and date ranges. To improve the import experience, when you import translated files that contain invalid records, the valid records are imported.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions.

**Who:** To export metadata files from the Translation Workbench, admins and developers need the Manage Translation and Create Documents permissions.

**Why:** Filtering provides granular control, helps create smaller, more efficient translation packages, and you can create highly precise translation files. For example, you can limit the export to only records modified since a specific date. Or, you can focus on recently changed items when you define a date range based on the source’s last modified date.

When you import translated files that contain invalid records, the valid records are imported. All errors are reported and the error report is a link to a .zip archive. Previously, only up to 50 errors were reported, there was complete failure or success, and the error report was available as an email attachment.

**How:** To create files for your translators that contain your Salesforce org’s translatable metadata, from Setup, in the Quick Find box, enter Export, and then select **Export**. If data translation is enabled, select the Metadata translation type. Then filter by Salesforce Setup components or by modification date.

#### See Also

- [_Salesforce Help_: Export Metadata Translation Files](https://help.salesforce.com/s/articleView?id=platform.workbench_export.htm&language=en_US)
- [_Salesforce Help_: Import Translated Files](https://help.salesforce.com/s/articleView?id=platform.workbench_import.htm&language=en_US)