---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15e6bbaf011bbfa1342b9db5b7fa0e7d1515ec1f2809fba328aee40f10f5f434
title: Query Archived Data from Deleted Objects in Archive Apex
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_archive_query_deleted_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_query_deleted_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e867d9b791c4889c40cafb11f3bff7cb685f0bb88a8c1ee047c643c54bc65320
description: Archive Apex Data Query now supports querying archived data from objects deleted from your production schema. Previously, deleting an object from production made its archived data inaccessible.
products:
  - Cross Cloud
release: "262"
---
# Query Archived Data from Deleted Objects in Archive Apex

Archive Apex Data Query now supports querying archived data from objects deleted from your production schema. Previously, deleting an object from production made its archived data inaccessible.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions. This feature is available in both Archive 2.0 (Apex) and the Archive managed package (SDK).

**When:** Effective Summer '26

**Why:** Delete objects to clean up your schema and still query their archived data. Previously, deleting an object from production made its archived data inaccessible.

**How:** This capability is automatically available when you use Archive Apex Data Query. No setup or configuration is required. When you query archived data, Archive now includes objects that have been deleted from your production schema.

#### See Also

- [_Salesforce Help_: Archive Apex Data Queries](https://help.salesforce.com/s/articleView?id=xcloud.archive_apex_data_queries.htm&type=5&language=en_US)