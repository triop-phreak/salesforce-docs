---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0e29808f8b1728e919541803ee7e161318448deccb96b9e111bdea026640eb9
title: Manage Staged Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_import_manage_staged_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_import_manage_staged_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 597ec3fec3883e57982a1549143890d712dcc530be674a06bb894967fd72d49c
description: View or clear records in the staging area before archiving them.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage Staged Data

View or clear records in the staging area before archiving them.

The staging area stores records imported from both local drive and AWS S3 sources. After importing data, manage staged data to review what's imported or clear the staging area to start over before creating an archive policy.

## View Staged Content

Generate a summary report of records in the staging area.

Generate an audit file that shows what records are in the staging area, grouped by object type. The report helps you verify your import before creating an archive policy.

1. From the Archive home page, click the Import icon.
2. Click **Generate summary**.
3. In the Generate Summary window, click **Generate** to confirm.
4. When the generation completes, go to the Activities tab and download the summary report.

The report contains record counts by object type for all records in the staging area that haven't been archived yet.

## Clear Staging Area

Delete all records from the staging area that haven't been archived yet.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Clearing the staging area permanently deletes all imported records that haven't been archived yet. This action can't be undone. Make sure that you don't need these records before clearing.

1. From the Archive home page, click the Import icon.
2. Click **Delete staged data**.
3. In the Delete Staged Data? window, review the warning and click **Delete** to confirm.

A confirmation message appears. The staging area is now empty.