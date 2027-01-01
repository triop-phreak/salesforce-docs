---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b2b89aa1dd34b12885a73f985afba077137003819d177e8ff8eb54924c14ffe
title: Archive Incremental Export
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_incremental_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_incremental_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e55fdd19fd99360ed7cd98bd3db6912a7bd3b25f74a603f70ef717030e03c68
description: Incremental exports to an Amazon S3 bucket send only data archived since your last export, instead of the entire dataset from the Archive app every time. They run daily and send CSV files that include attachments.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Archive Incremental Export

Incremental exports to an Amazon S3 bucket send only data archived since your last export, instead of the entire dataset from the Archive app every time. They run daily and send CSV files that include attachments.

## How Incremental Exports Work

To turn on incremental exports, select **Export new data automatically** when you set up an export. In a non-Hyperforce region, select **Automatically export new data**. Archive then runs an incremental export daily for the objects in the export. Each run lasts up to 23 hours and exports as much data as possible in that window.

If a run stops at the 23-hour limit with records still waiting, then the next day's run continues from the last record exported. The export continues daily, even on days with no new archived data, until Archive exports all waiting records.

After Archive exports all waiting records, daily runs export only newly archived data. If Archive didn't archive new data, then the export doesn't run.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Exports to an S3 bucket or a CSV file don't apply record sharing. Users with the Archive Enable Export permission, which is in the Archive Admin permission set, can export every record that matches the export settings. Treat this permission as you would Modify All and give it only to a small group of Archive admins.

## Object Selection

In a non-Hyperforce region, exports to your Amazon S3 bucket include all objects or only the objects that you select. If you select specific objects, then the next daily export reviews all records in Archive and exports only the records that match your selection. As with the initial export, the filtered export continues in daily runs of up to 23 hours until it covers all matching historical data. After the export covers all matching historical data, it captures new matching data as Archive detects it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note On Hyperforce, object selection isn't available for exports to your Amazon S3 bucket. To export on Hyperforce, see [Export Archive Data to Your Amazon S3 Bucket on Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.archive_export_to_s3_hyperforce.htm&release=264.0.0&type=5 "Send data from the Archive app on Hyperforce to an Amazon S3 bucket that you control. Archive generates the bucket policy, so you grant access in AWS without sharing access keys. Archive exports all objects in your staging area and groups them by object type.").

For more information, see [Export to AWS S3 Bucket](https://help.salesforce.com/s/articleView?id=xcloud.archive_export_to_aws_s3_bucket.htm&release=264.0.0&type=5 "Export data from the Archive app to an AWS S3 bucket as CSV files, including attachments. Run a one-time export, or turn on daily incremental exports to send only newly archived data.").