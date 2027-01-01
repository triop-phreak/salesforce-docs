---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df91aa9da3ef10f3e9f94184f4f49fad6dd09c8ebed17e9f891014d2fdbd9f7d
title: Manage Staged Data Before Archiving
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_262_archive_import_staging_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_262_archive_import_staging_management.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00e02cbea794fc0c67d45b740a36a77120dadd8b434b71f9300c0d9c9a109133
description: View or clear records in the staging area before you create an archive policy. Generate a summary report to see what records you imported, grouped by object type. Clear the staging area to delete unarchived records and start over.
products:
  - Cross Cloud
release: "262"
---
# Manage Staged Data Before Archiving

View or clear records in the staging area before you create an archive policy. Generate a summary report to see what records you imported, grouped by object type. Clear the staging area to delete unarchived records and start over.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Performance, and Unlimited editions. This feature is available in both Archive 2.0 and the Archive managed package.

**How:** From the Archive home page, click the **Import** icon. To generate a summary report, click **Generate summary**, and then click **Generate** to confirm. When the generation completes, go to the **Activities** tab and download the summary report.

To clear the staging area, click **Delete staged data**, review the warning, and then click **Delete** to confirm. Clearing the staging area permanently deletes all imported records that haven't been archived yet. This action can't be undone.

#### See Also

- [_Salesforce Help_: Manage Staged Data (Archive 2.0)](https://help.salesforce.com/s/articleView?id=xcloud.archive_import_manage_staged_data.htm&type=5&language=en_US)
- [_Salesforce Help_: Manage Staged Data (Archive Managed Package)](https://help.salesforce.com/s/articleView?id=platform.archive_o_import_manage_staged_data.htm&type=5&language=en_US)