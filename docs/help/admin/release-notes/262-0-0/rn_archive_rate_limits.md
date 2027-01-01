---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c18c98cf078cdd6660decd2ce8580471d87f191681ac4930609b09bff46150ec
title: Maintain Reliable Archive Performance with Request Rate Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_archive_rate_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_rate_limits.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f972c430a5d64576e434c27d35a7a707430fffdc6bbde71e7a03edb58b102dd
description: Archive enforces request rate limits for Data Query and Unarchive operations to maintain system stability and performance. If you exceed a limit, the system returns status code 429 and requires you to wait before retrying.
products:
  - Cross Cloud
release: "262"
---
# Maintain Reliable Archive Performance with Request Rate Limits

Archive enforces request rate limits for Data Query and Unarchive operations to maintain system stability and performance. If you exceed a limit, the system returns status code 429 and requires you to wait before retrying.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions. These limits apply to both Archive 2.0 (Apex) and the Archive managed package (SDK).

**When:** Effective Summer '26

**Why:** Archive enforces these rate limits to maintain system stability:

- **Apex Data Query:** 1,000 requests per minute, 30,000 requests per hour, 100,000 requests per day (per org). Wait until the next interval if you hit a limit.
- **Apex Unarchive:** 50 requests per hour (per org). Wait 1 hour before retrying if you hit this limit.

**How:** These limits are automatically enforced. When designing integrations, handle rate limit responses by implementing retry logic with appropriate wait times.

#### See Also

- [_Salesforce Help_: Archive Apex Data Queries](https://help.salesforce.com/s/articleView?id=xcloud.archive_apex_data_queries.htm&type=5&language=en_US)
- [_Salesforce Help_: Unarchive Apex](https://help.salesforce.com/s/articleView?id=xcloud.archive_apex_unarchive_records.htm&type=5&language=en_US)