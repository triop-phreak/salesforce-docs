---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd2870d5be70dd8a16f2462e070f5a1d3e64c7b02fcac651c28265585b2547ef
title: Manage Staged Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_import_manage_staged_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_import_manage_staged_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9123706a0d691436d2ad5e22ec8e6cf987b9ed9c3cfbd28c5ddc1915f5f3a52
description: View or clear records in the staging area before archiving them.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Manage Staged Data

View or clear records in the staging area before archiving them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

The staging area stores records imported from AWS S3 sources. After importing data, manage staged data to review what's imported or clear the staging area to start over before creating an archive policy.

## View Staged Content

Generate a summary report of records in the staging area.

Generate an audit file that shows what records are in the staging area, grouped by object type. The report helps you verify your import before creating an archive policy.

1. From the Archive Home Page, click the Import Data icon.
2. Click **Generate summary**.
3. In the Generate Summary window, click **Generate** to confirm.
4. When the generation completes, go to the Activities tab and download the summary report.

The report contains record counts by object type for all records in the staging area that haven't been archived yet.

## Clear Staging Area

Delete all records from the staging area that haven't been archived yet.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_important.png)

Important Clearing the staging area permanently deletes all imported records that haven't been archived yet. This action can't be undone. Make sure that you don't need these records before clearing.

1. From the Archive Home Page, click the Import Data icon.
2. Click **Delete staged data**.
3. In the Delete Staged Data? window, review the warning and click **Delete** to confirm.

A confirmation message appears. The staging area is now empty.