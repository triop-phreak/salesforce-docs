---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41a8dbc3f39e3d8ea4580d61c4621fad53a6317be71bb213ea92656963624342
title: Platform Cache Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/platformcache/apex-platform-cache-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-platform-cache-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c86b25233ca3509ef8bdaf03595660ff22b14cfa832ebc537eb2405e7813ac6
products:
  - Salesforce Platform
---

# Platform Cache Limits

These limits apply when using Platform Cache.

## Platform Cache Limits

Key Size Limits

| Limit            | Value         |
| ---------------- | ------------- |
| Maximum key size | 50 characters |

Edition-specific Limits

This table shows the amount of Platform Cache available for different types of orgs. To purchase more cache, contact your Salesforce representative.

| Edition                   | Cache Size |
| ------------------------- | ---------- |
| Enterprise                | 10 MB      |
| Unlimited and Performance | 30 MB      |
| All others                | 0 MB       |

Partition Size Limits

| Limit                  | Value |
| ---------------------- | ----- |
| Minimum partition size | 1 MB  |

Session Cache Limits

| Limit                                                        | Value                    |
| ------------------------------------------------------------ | ------------------------ |
| Maximum size of a single cached item (for `put()` methods)   | 100 KB                   |
| Maximum local cache size for a partition, per-request^1 | 500 KB                   |
| Minimum developer-assigned time-to-live                      | 300 seconds (5 minutes)  |
| Maximum developer-assigned time-to-live                      | 28,800 seconds (8 hours) |
| Maximum session cache time-to-live                           | 28,800 seconds (8 hours) |

Org Cache Limits

| Limit                                                        | Value                      |
| ------------------------------------------------------------ | -------------------------- |
| Maximum size of a single cached item (for `put()` methods)   | 100 KB                     |
| Maximum local cache size for a partition, per-request^1 | 1,000 KB                   |
| Minimum developer-assigned time-to-live                      | 300 seconds (5 minutes)    |
| Maximum developer-assigned time-to-live                      | 172,800 seconds (48 hours) |
| Default org cache time-to-live                               | 86,400 seconds (24 hours)  |

^1 Local cache is the application server’s in-memory container that the client interacts with during a request.
